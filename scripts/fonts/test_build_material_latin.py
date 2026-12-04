"""CLI output safety; the real font recipe is proven separately by --check."""

import contextlib
import importlib.util
import io
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

SPEC = importlib.util.spec_from_file_location(
    "build_material_latin", Path(__file__).with_name("build-material-latin.py"))
BUILDER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(BUILDER)


class OutputSafetyTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory(prefix="matter-font-output-test-")
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.source = self.root / "upstream.woff2"
        self.license = self.root / "upstream-license.md"
        self.source.write_bytes(b"original font input")
        self.license.write_bytes(b"original license input")
        self.output = self.root / "output"
        self.output.mkdir()
        self.font = self.output / BUILDER.FONT_NAME
        self.license_copy = self.output / BUILDER.LICENSE_NAME
        self.coverage = self.root / "coverage.json"
        self.font.write_bytes(b"derived font")
        self.license_copy.write_bytes(self.license.read_bytes())
        self.coverage.write_bytes(b'{"schema_version": 1}\n')

    def invoke(self, coverage=None, check=False):
        arguments = ["build-material-latin.py", "--source", str(self.source),
                     "--license", str(self.license), "--output-dir", str(self.output),
                     "--coverage", str(coverage or self.coverage)]
        if check:
            arguments.append("--check")
        # Isolate the CLI write boundary from outline/shaping verification.
        with mock.patch.object(sys, "argv", arguments), mock.patch.object(
            BUILDER, "build", return_value=(b"derived font", b'{"schema_version": 1}\n', 0)
        ), contextlib.redirect_stdout(io.StringIO()):
            BUILDER.main()

    def snapshot(self):
        return {str(path.relative_to(self.root)): (path.read_bytes(), path.stat().st_mtime_ns)
                for path in self.root.rglob("*") if path.is_file()}

    def assert_refused(self, message, **arguments):
        before = self.snapshot()
        with self.assertRaisesRegex(ValueError, message):
            self.invoke(**arguments)
        self.assertEqual(self.snapshot(), before)

    def test_manifest_cannot_replace_font_or_license(self):
        for path in (self.font, self.license_copy):
            for check in (False, True):
                with self.subTest(path=path.name, check=check):
                    self.assert_refused("Output paths must be distinct", coverage=path,
                                        check=check)

    def test_manifest_cannot_alias_output_through_symlink(self):
        alias = self.root / "coverage-alias.json"
        for path in (self.font, self.license_copy):
            alias.symlink_to(path)
            for check in (False, True):
                with self.subTest(path=path.name, check=check):
                    self.assert_refused("Output paths must be distinct", coverage=alias,
                                        check=check)
            alias.unlink()

    def test_nonexistent_outputs_cannot_share_a_symlink_target(self):
        self.coverage.unlink()
        self.font.unlink()
        self.coverage.symlink_to(self.font)
        self.assert_refused("Output paths must be distinct")

    def test_manifest_cannot_alias_output_through_hard_link(self):
        alias = self.root / "coverage-alias.json"
        for path in (self.font, self.license_copy):
            os.link(path, alias)
            for check in (False, True):
                with self.subTest(path=path.name, check=check):
                    self.assert_refused("Output paths must be distinct", coverage=alias,
                                        check=check)
            alias.unlink()

    def test_output_hard_links_cannot_overwrite_either_input(self):
        for path in (self.font, self.license_copy, self.coverage):
            for source in (self.source, self.license):
                path.unlink()
                os.link(source, path)
                for check in (False, True):
                    with self.subTest(path=path.name, source=source.name, check=check):
                        self.assert_refused("Refusing to overwrite an original input",
                                            check=check)
                path.unlink()
                path.write_bytes(b"existing output")

    def test_ordinary_output_paths_are_written(self):
        self.font.unlink()
        self.license_copy.unlink()
        self.coverage.unlink()
        original_inputs = (self.source.read_bytes(), self.license.read_bytes())
        self.invoke()
        self.assertEqual(self.font.read_bytes(), b"derived font")
        self.assertEqual(self.license_copy.read_bytes(), original_inputs[1])
        self.assertEqual(self.coverage.read_bytes(), b'{"schema_version": 1}\n')
        self.assertEqual((self.source.read_bytes(), self.license.read_bytes()), original_inputs)

    def test_check_leaves_matching_and_mismatched_files_untouched(self):
        before = self.snapshot()
        self.invoke(check=True)
        self.assertEqual(self.snapshot(), before)
        self.coverage.write_bytes(b"changed manifest")
        self.assert_refused("Reproduction mismatch: coverage.json", check=True)


if __name__ == "__main__":
    unittest.main()
