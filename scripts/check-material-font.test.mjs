import assert from "node:assert/strict";
import { readFile, mkdtemp, rm, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { inspectMaterialFont, readMaterialFontProblems } from "./check-material-font.mjs";

const paths = ["scripts/fonts/material-latin.coverage.json", "public/matter-material/MatterMaterialLatin-Regular.woff2",
  "public/matter-material/SourceSans3-LICENSE.md", "app/layout.tsx"];
const [manifest, font, license, layout] = await Promise.all(paths.map((path) => readFile(path)));
const fixture = () => ({ manifest: JSON.parse(manifest), font: Buffer.from(font), license: Buffer.from(license),
  layout: layout.toString("utf8") });

test("binds the actual font and license to the loader's generated Unicode coverage", async () => {
  assert.deepEqual(inspectMaterialFont(fixture()), []);
  assert.deepEqual(await readMaterialFontProblems(), []);
});

test("rejects altered font bytes, truncated files and altered license text", () => {
  const altered = fixture();
  altered.font[20] ^= 1;
  assert.match(inspectMaterialFont(altered).join("\n"), /font bytes differ/u);
  assert.match(inspectMaterialFont({ ...fixture(), font: font.subarray(0, -1) }).join("\n"), /font bytes differ/u);
  assert.match(inspectMaterialFont({ ...fixture(), license: Buffer.from("changed") }).join("\n"), /license differs/u);
});

test("rejects broadened, incomplete or dynamic loader coverage", () => {
  for (const value of ['"U+0-10FFFF"', '"U+0041-005A"', 'getCoverage()']) {
    const input = fixture();
    input.layout = input.layout.replace(/value: "U\+[^"]+"/u, `value: ${value}`);
    assert.match(inspectMaterialFont(input).join("\n"), /loader Unicode coverage differs/u);
  }
});

test("rejects duplicate Unicode descriptors regardless of CSS casing", () => {
  const input = fixture();
  input.layout = input.layout.replace('prop: "unicode-range",',
    'prop: "UNICODE-RANGE", value: "U+0041-005A" }, { prop: "unicode-range",');
  assert.match(inspectMaterialFont(input).join("\n"), /loader Unicode coverage differs/u);
});

test("keeps explicit fallback families out of the material stack", () => {
  for (const fallback of ['["Arial"]', 'getFallback()']) {
    const input = fixture();
    input.layout = input.layout.replace('variable: "--font-material-latin",',
      `variable: "--font-material-latin", fallback: ${fallback},`);
    assert.match(inspectMaterialFont(input).join("\n"), /original fallback stack/u);
  }
  const input = fixture();
  input.layout = input.layout.replace('variable: "--font-material-latin",',
    'variable: "--font-material-latin", fallback: [],');
  assert.deepEqual(inspectMaterialFont(input), []);
});

test("compares semantic coverage while ignoring whitespace, case and ordering", () => {
  const input = fixture();
  input.manifest.unicode_range = input.manifest.unicode_range.split(",").reverse().join(",\n").toLowerCase();
  assert.deepEqual(inspectMaterialFont(input), []);
});

test("rejects missing and duplicate material loaders without mistaking comments for loaders", () => {
  const input = fixture();
  const loader = /const materialLatin = localFont\([\s\S]+?\n\}\);/u.exec(input.layout)[0];
  assert.match(inspectMaterialFont({ ...input, layout: input.layout.replace(loader, `/* ${loader} */`) }).join("\n"),
    /exactly one/u);
  assert.match(inspectMaterialFont({ ...input, layout: `${input.layout}\n${loader}` }).join("\n"), /exactly one/u);
});

test("rejects changed loader delivery settings and malformed receipt identity", () => {
  for (const [before, after] of [['weight: "400"', 'weight: "700"'], ['preload: false', 'preload: true'],
    ['adjustFontFallback: false', 'adjustFontFallback: true'], ['display: "swap"', 'display: "block"'],
    ['../public/matter-material/MatterMaterialLatin-Regular.woff2', '../public/matter-ui/DepartureMono-Regular.woff2']]) {
    const input = fixture();
    input.layout = input.layout.replaceAll(before, after);
    assert.match(inspectMaterialFont(input).join("\n"), /approved asset/u);
  }
  for (const patch of [{ schema_version: 2 }, { asset: "../untrusted.woff2" }, { sha256: "" }, { bytes: 0 }]) {
    const input = fixture();
    Object.assign(input.manifest, patch);
    assert.match(inspectMaterialFont(input).join("\n"), /invalid identity/u);
  }
  for (const patch of [{ unicode_range: "U+110000" }, { unicode_range: "U+0060-0040" }, { unicode_count: 1 }]) {
    const input = fixture();
    Object.assign(input.manifest, patch);
    assert.match(inspectMaterialFont(input).join("\n"), /invalid Unicode/u);
  }
});

test("reports missing inputs and malformed JSON as failed checks", async () => {
  const root = await mkdtemp(join(tmpdir(), "matter-font-check-"));
  try {
    assert.equal((await readMaterialFontProblems(root)).length, paths.length);
    await Promise.all(paths.map(async (path, index) => {
      const target = join(root, path);
      await mkdir(join(target, ".."), { recursive: true });
      await writeFile(target, index === 0 ? "{" : [manifest, font, license, layout][index]);
    }));
    assert.deepEqual(await readMaterialFontProblems(root), ["Material font coverage receipt must be valid JSON."]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
