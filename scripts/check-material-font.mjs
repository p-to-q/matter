import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

const ASSET = "public/matter-material/MatterMaterialLatin-Regular.woff2";
const LICENSE = "public/matter-material/SourceSans3-LICENSE.md";
const MANIFEST = "scripts/fonts/material-latin.coverage.json";
const VARIABLE = "--font-material-latin";
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function coverage(value) {
  if (typeof value !== "string") return null;
  const tokens = value.split(",");
  if (tokens.length > 512) return null;
  const ranges = [];
  for (const token of tokens) {
    const match = /^U\+([\dA-F]{1,6})(?:-([\dA-F]{1,6}))?$/iu.exec(token.trim());
    if (match === null) return null;
    const start = Number.parseInt(match[1], 16);
    const end = Number.parseInt(match[2] ?? match[1], 16);
    if (start > end || end > 0x10ffff) return null;
    ranges.push([start, end]);
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of ranges) {
    const previous = merged.at(-1);
    if (previous !== undefined && start <= previous[1] + 1) previous[1] = Math.max(previous[1], end);
    else merged.push([start, end]);
  }
  return {
    identity: JSON.stringify(merged),
    count: merged.reduce((total, [start, end]) => total + end - start + 1, 0),
  };
}

function property(object, name) {
  if (!ts.isObjectLiteralExpression(object)) return undefined;
  const matches = object.properties.filter((entry) => ts.isPropertyAssignment(entry)
    && (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name)) && entry.name.text === name);
  return matches.length === 1 ? matches[0].initializer : undefined;
}

function string(node) {
  return node !== undefined && ts.isStringLiteral(node) ? node.text : undefined;
}

function fontOptions(layout) {
  // Parse source without executing it. Next requires these loader options to
  // remain literal, so imports and declarations are the boundary to inspect.
  const source = ts.createSourceFile("layout.tsx", layout, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const loaders = new Set(source.statements.filter((node) => ts.isImportDeclaration(node)
    && ts.isStringLiteral(node.moduleSpecifier) && node.moduleSpecifier.text === "next/font/local")
    .map((node) => node.importClause?.name?.text).filter(Boolean));
  const matches = [];
  function visit(node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && loaders.has(node.expression.text)
      && node.arguments.length === 1 && string(property(node.arguments[0], "variable")) === VARIABLE) {
      matches.push(node.arguments[0]);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return matches.length === 1 ? matches[0] : null;
}

export function inspectMaterialFont({ manifest, font, license, layout }) {
  const failures = [];
  if (manifest?.schema_version !== 1 || manifest.asset !== ASSET
    || !Number.isSafeInteger(manifest.bytes) || manifest.bytes <= 0
    || !/^[a-f0-9]{64}$/u.test(manifest.sha256 ?? "")
    || manifest.source?.license_filename !== "SourceSans3-LICENSE.md"
    || !/^[a-f0-9]{64}$/u.test(manifest.source?.license_sha256 ?? "")) {
    return ["Material font coverage receipt has invalid identity or digest fields."];
  }
  if (font.length !== manifest.bytes || sha256(font) !== manifest.sha256) {
    failures.push("Material font bytes differ from the generated coverage receipt; rebuild and verify the font.");
  }
  if (sha256(license) !== manifest.source.license_sha256) {
    failures.push("Material font license differs from the generated coverage receipt.");
  }
  const expected = coverage(manifest.unicode_range);
  if (expected === null || expected.count !== manifest.unicode_count) {
    failures.push("Material font coverage receipt has an invalid Unicode range or character count.");
  }
  const options = fontOptions(layout);
  if (options === null) {
    failures.push("Expected exactly one next/font/local loader for the material font variable.");
    return failures;
  }
  const fallback = property(options, "fallback");
  if (string(property(options, "src")) !== `../${ASSET}`
    || string(property(options, "weight")) !== "400"
    || string(property(options, "display")) !== "swap"
    || property(options, "preload")?.kind !== ts.SyntaxKind.FalseKeyword
    || property(options, "adjustFontFallback")?.kind !== ts.SyntaxKind.FalseKeyword
    || (fallback !== undefined && (!ts.isArrayLiteralExpression(fallback) || fallback.elements.length !== 0))) {
    failures.push("Material font loader must use the approved asset at 400 with swap, no preload and the original fallback stack.");
  }
  const declarations = property(options, "declarations");
  const ranges = declarations !== undefined && ts.isArrayLiteralExpression(declarations)
    ? declarations.elements.filter((entry) => string(property(entry, "prop"))?.toLowerCase() === "unicode-range") : [];
  const actual = ranges.length === 1 ? coverage(string(property(ranges[0], "value"))) : null;
  if (actual === null || expected === null || actual.identity !== expected.identity) {
    failures.push("Material font loader Unicode coverage differs from the generated receipt.");
  }
  return failures;
}

export async function readMaterialFontProblems(root = process.cwd()) {
  const paths = [MANIFEST, ASSET, LICENSE, "app/layout.tsx"];
  const reads = await Promise.allSettled(paths.map((path) => readFile(join(root, path))));
  const failures = reads.flatMap((result, index) => result.status === "rejected"
    ? [`Cannot read material font input ${paths[index]}: ${result.reason.code ?? "read failed"}.`] : []);
  if (failures.length > 0) return failures;
  let manifest;
  try {
    manifest = JSON.parse(reads[0].value.toString("utf8"));
  } catch {
    return ["Material font coverage receipt must be valid JSON."];
  }
  return inspectMaterialFont({ manifest, font: reads[1].value, license: reads[2].value,
    layout: reads[3].value.toString("utf8") });
}
