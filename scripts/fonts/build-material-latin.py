#!/usr/bin/env python3
"""Build and verify the one licensed, static Matter material Latin face offline."""

import argparse
import hashlib
import io
import json
import platform
import string
import unicodedata
from importlib.metadata import version
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import uharfbuzz as hb

ROOT = Path(__file__).resolve().parents[2]
FONT_NAME = "MatterMaterialLatin-Regular.woff2"
LICENSE_NAME = "SourceSans3-LICENSE.md"
SOURCE_SHA256 = "5f16566f7a40d39b339ad26be151fa5a1ab1f0c2574c7a2e619765584a1acbd8"
LICENSE_SHA256 = "56af9b9c6715597e458284a474dc118a50a4150e9d547c70f7b4a33c3e6a9328"
VERSIONS = {"fonttools": "4.61.1", "brotli": "1.2.0", "uharfbuzz": "0.53.0"}
MAX_FONT_BYTES = 22 * 1024
EXISTING_EMITTED_BYTES = 105632
EMITTED_CEILING_BYTES = 128 * 1024
BLOCKS = {
    "printable_basic_latin": (0x0020, 0x007E),
    "printable_latin_1_and_latin_extended_a": (0x00A0, 0x017F),
    "combining_diacritical_marks": (0x0300, 0x036F),
    "capital_sharp_s": (0x1E9E, 0x1E9E),
    "general_punctuation": (0x2000, 0x206F),
    "euro": (0x20AC, 0x20AC),
    "trademark": (0x2122, 0x2122),
}
FEATURES = [
    "ccmp", "locl", "liga", "clig", "calt", "rlig", "rclt",
    "kern", "mark", "mkmk", "curs", "numr", "dnom", "frac",
]
NAMES = {
    1: "Matter Material Latin",
    2: "Regular",
    3: "1.000;Matter;MatterMaterialLatin-Regular",
    4: "Matter Material Latin Regular",
    5: "Version 1.000; upstream 3.052",
    6: "MatterMaterialLatin-Regular",
    16: "Matter Material Latin",
    17: "Regular",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def paths_alias(left, right):
    return left.resolve() == right.resolve() or (
        left.exists() and right.exists() and left.samefile(right))


def unicode_ranges(points):
    ranges = []
    for point in sorted(points):
        if ranges and ranges[-1][1] + 1 == point:
            ranges[-1][1] = point
        else:
            ranges.append([point, point])
    return [f"U+{a:04X}" if a == b else f"U+{a:04X}-{b:04X}" for a, b in ranges]


def sfnt(font):
    previous = font.flavor
    font.flavor = None
    stream = io.BytesIO()
    font.save(stream, reorderTables=True)
    font.flavor = previous
    return stream.getvalue()


def hb_font(data):
    font = hb.Font(hb.Face(data))
    hb.ot_font_set_funcs(font)
    font.scale = (1000, 1000)
    return font


def shape(font, glyph_order, text, language, features):
    buffer = hb.Buffer()
    buffer.add_str(text)
    buffer.direction = "ltr"
    buffer.script = "Latn"
    buffer.language = language
    hb.shape(font, buffer, features)
    return [
        (glyph_order[info.codepoint], info.cluster, pos.x_advance, pos.y_advance,
         pos.x_offset, pos.y_offset)
        for info, pos in zip(buffer.glyph_infos, buffer.glyph_positions)
    ]


def verify(reference, result, source_glyph_order, expected_cmap):
    require(set(result.getBestCmap()) == set(expected_cmap), "Unicode coverage changed")
    require(len(result.getGlyphOrder()) == len(source_glyph_order), "Glyph closure changed")
    require(not {"fvar", "gvar", "avar", "HVAR", "MVAR", "STAT"} & set(result.keys()),
            "Variable font metadata remains")
    require(result["OS/2"].usWeightClass == 400, "Expected weight 400")
    require(result["OS/2"].fsSelection & 0x261 == 0x40, "Expected regular upright selection")
    require(result["head"].macStyle & 3 == 0 and result["post"].italicAngle == 0,
            "Expected upright, non-bold metadata")
    require(result["OS/2"].fsType == 0, "Unexpected embedding restriction")
    require({"GDEF", "GSUB", "GPOS"} <= set(result.keys()), "Missing layout tables")
    for name_id, text in NAMES.items():
        records = [n.toUnicode() for n in result["name"].names if n.nameID == name_id]
        require(records and set(records) == {text}, f"Unexpected name ID {name_id}")
    for record in result["name"].names:
        if record.nameID not in {0, 7, 13, 14}:
            require("source" not in record.toUnicode().lower(), "Reserved name remains")
    for table, fields in {
        "head": ["unitsPerEm"],
        "hhea": ["ascent", "descent", "lineGap"],
        "OS/2": ["sTypoAscender", "sTypoDescender", "sTypoLineGap", "usWinAscent",
                 "usWinDescent", "sxHeight", "sCapHeight"],
    }.items():
        for field in fields:
            require(getattr(reference[table], field) == getattr(result[table], field),
                    f"Changed vertical metric {table}.{field}")
    result_order = result.getGlyphOrder()
    for gid, source_glyph in enumerate(source_glyph_order):
        result_glyph = result_order[gid]
        require(result["hmtx"][result_glyph] == reference["hmtx"][source_glyph],
                f"Changed glyph metric {source_glyph}")
        original_points, original_ends, original_flags = reference["glyf"][source_glyph].getCoordinates(reference["glyf"])
        derived_points, derived_ends, derived_flags = result["glyf"][result_glyph].getCoordinates(result["glyf"])
        require(list(original_points) == list(derived_points)
                and list(original_ends) == list(derived_ends)
                and [flag & 1 for flag in original_flags] == [flag & 1 for flag in derived_flags],
                f"Changed glyph outline {source_glyph}")
    result_cmap = result.getBestCmap()
    for point, source_glyph in expected_cmap.items():
        require(result["hmtx"][result_cmap[point]] == reference["hmtx"][source_glyph],
                f"Changed horizontal metric U+{point:04X}")
    require(result["hmtx"][result_cmap[0x20]] == (200, 0), "Changed space metrics")
    require(result["glyf"][".notdef"].numberOfContours > 0, "Missing .notdef outline")

    original = hb_font(sfnt(reference))
    derived = hb_font(sfnt(result))
    original_order = reference.getGlyphOrder()
    texts = {chr(point) for point in expected_cmap}
    texts.update(a + b for a in string.ascii_letters for b in string.ascii_letters)
    texts.update(
        decomposed for point in expected_cmap
        if (decomposed := unicodedata.normalize("NFD", chr(point))) != chr(point)
        and all(ord(char) in expected_cmap for char in decomposed)
    )
    texts.update([
        "AVATAR To Wa Yo office affinity ffi ffl fi fl 0123456789",
        "Straße STRAẞE größer ÄÖÜ äöü ß ẞ – „Grüße“ … € 1.234,56",
        "English: “quotes”, ‘apostrophes’, non-breaking\u00a0space; 1/2 3/4.",
        "A\u0308 a\u0308 O\u0308 o\u0308 U\u0308 u\u0308 e\u0301 a\u0308\u0301",
        "\u2007\u2009\u200a\u200b\u202f fi\u00adnance",
    ])
    count = 0
    for language in ["en", "de"]:
        for features in [{}, {"kern": False, "liga": False}, {"frac": True}]:
            for text in sorted(texts):
                require(shape(original, original_order, text, language, features)
                        == shape(derived, source_glyph_order, text, language, features),
                        f"Changed shaping for {text!r} ({language}, {features})")
                count += 1
    return count


def build(source_bytes, license_bytes):
    require(digest(source_bytes) == SOURCE_SHA256, "Source SHA-256 mismatch")
    require(digest(license_bytes) == LICENSE_SHA256, "License SHA-256 mismatch")
    tools = {name: version(name) for name in VERSIONS}
    require(tools == VERSIONS, f"Use pinned requirements: got {tools}")
    source = TTFont(io.BytesIO(source_bytes), recalcTimestamp=False)
    require([(a.axisTag, a.minValue, a.maxValue) for a in source["fvar"].axes]
            == [("wght", 200.0, 900.0)], "Unexpected source axes")
    source_cmap = source.getBestCmap()
    requested = {c for lo, hi in BLOCKS.values() for c in range(lo, hi + 1)}
    expected_cmap = {c: source_cmap[c] for c in sorted(requested & source_cmap.keys())}
    require(len(expected_cmap) == 426, "Unexpected source coverage")
    require(set(range(0x20, 0x7F)) | set(range(0xA0, 0x180)) | {0x1E9E}
            <= expected_cmap.keys(), "Missing core Latin coverage")
    font = instantiateVariableFont(source, {"wght": 400}, inplace=True)
    reference = TTFont(io.BytesIO(sfnt(font)), recalcTimestamp=False)
    # STAT and its axis labels are not meaningful on the fully instantiated face.
    del font["STAT"]
    for name_id, text in NAMES.items():
        font["name"].removeNames(nameID=name_id)
        font["name"].setName(text, name_id, 3, 1, 0x409)
    # Instancing changes weight but does not set the Regular selection bit.
    font["OS/2"].fsSelection = (font["OS/2"].fsSelection & ~0x221) | 0x40
    options = subset.Options()
    options.layout_features = FEATURES
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 16, 17]
    options.notdef_outline = True
    options.recalc_timestamp = False
    options.canonical_order = True
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=expected_cmap)
    subsetter.subset(font)
    glyph_order = font.getGlyphOrder()
    font.flavor = "woff2"
    stream = io.BytesIO()
    font.save(stream, reorderTables=True)
    output = stream.getvalue()
    require(len(output) <= MAX_FONT_BYTES, "Font exceeds the 22 KiB asset target")
    require(EXISTING_EMITTED_BYTES + len(output) <= EMITTED_CEILING_BYTES,
            "Font exceeds the unchanged 128 KiB emitted-font ceiling")
    # Reopen compressed bytes so verification covers the deliverable, not just memory.
    result = TTFont(io.BytesIO(output), recalcTimestamp=False, checkChecksums=2)
    comparisons = verify(reference, result, glyph_order, expected_cmap)
    coverage = {
        "schema_version": 1,
        "asset": f"public/matter-material/{FONT_NAME}",
        "bytes": len(output),
        "sha256": digest(output),
        "source": {
            "filename": "SourceSans3VF-Upright.woff2", "bytes": len(source_bytes),
            "sha256": SOURCE_SHA256, "version": "3.052", "weight": 400,
            "upstream_project": "https://github.com/adobe-fonts/source-sans",
            "license_filename": LICENSE_NAME, "license_sha256": LICENSE_SHA256,
        },
        "tools": {"python": platform.python_version(), **tools, "harfbuzz": hb.version_string()},
        "names": {str(key): value for key, value in NAMES.items()},
        "unicode_count": len(expected_cmap),
        "unicode_range": ", ".join(unicode_ranges(expected_cmap)),
        "requested_ranges": {key: unicode_ranges(range(lo, hi + 1))[0]
                             for key, (lo, hi) in BLOCKS.items()},
        "unmapped_in_source": unicode_ranges(requested - source_cmap.keys()),
        "glyph_count": len(glyph_order),
        "glyphs": [{"gid": gid, "source_glyph": name,
                    "unicodes": [f"U+{c:04X}" for c, glyph in expected_cmap.items() if glyph == name]}
                   for gid, name in enumerate(glyph_order)],
        "tables": sorted(tag for tag in result.keys() if tag != "GlyphOrder"),
        "layout_features": {tag: sorted({f.FeatureTag for f in result[tag].table.FeatureList.FeatureRecord})
                            for tag in ["GPOS", "GSUB"]},
        "metrics": {"units_per_em": result["head"].unitsPerEm,
                    "space_advance": result["hmtx"][result.getBestCmap()[0x20]][0],
                    "hhea": [result["hhea"].ascent, result["hhea"].descent, result["hhea"].lineGap],
                    "typo": [result["OS/2"].sTypoAscender, result["OS/2"].sTypoDescender,
                             result["OS/2"].sTypoLineGap]},
        "validation": {"shaping_comparisons": comparisons,
                       "languages": ["en", "de"], "horizontal_and_vertical_metrics_unchanged": True,
                       "glyph_outlines_unchanged": True},
        "budget": {"asset_target_bytes": MAX_FONT_BYTES,
                   "existing_emitted_bytes_assumption": EXISTING_EMITTED_BYTES,
                   "emitted_ceiling_bytes": EMITTED_CEILING_BYTES,
                   "combined_bytes_at_assumed_baseline": EXISTING_EMITTED_BYTES + len(output)},
    }
    return output, (json.dumps(coverage, ensure_ascii=False, indent=2) + "\n").encode(), comparisons


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--license", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, default=ROOT / "public/matter-material")
    parser.add_argument("--coverage", type=Path, default=ROOT / "scripts/fonts/material-latin.coverage.json")
    parser.add_argument("--check", action="store_true", help="Rebuild in memory and compare; write nothing")
    args = parser.parse_args()
    paths = [args.output_dir / FONT_NAME, args.output_dir / LICENSE_NAME, args.coverage]
    # Validate before combining paths with bytes: a dict would silently lose aliases.
    for index, path in enumerate(paths):
        require(not any(paths_alias(path, source) for source in (args.source, args.license)),
                "Refusing to overwrite an original input")
        for other in paths[:index]:
            require(not paths_alias(path, other),
                    f"Output paths must be distinct: {path} and {other}")
    license_bytes = args.license.read_bytes()
    output, coverage, comparisons = build(args.source.read_bytes(), license_bytes)
    files = zip(paths, (output, license_bytes, coverage))
    if args.check:
        for path, data in files:
            require(path.read_bytes() == data, f"Reproduction mismatch: {path.name}")
    else:
        for path, data in files:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    print(f"{'Verified' if args.check else 'Built'} {FONT_NAME}: {len(output)} bytes; "
          f"SHA-256 {digest(output)}; {comparisons} shaping comparisons passed")


if __name__ == "__main__":
    main()
