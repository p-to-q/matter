# Matter Material Latin

`MatterMaterialLatin-Regular.woff2` is a real static upright weight-400 Latin
subset derived from Adobe Source Sans 3 version 3.052, designed by Paul D. Hunt.
The modified family is **Matter Material Latin**. The font alone remains under
the SIL Open Font License 1.1; this does not change Matter's proprietary license.
The accompanying `SourceSans3-LICENSE.md` is the complete, unmodified original
license, including Adobe's copyright notice and Reserved Font Name `Source`.

## Identity and budget

| Property | Value |
| --- | --- |
| Asset size | 22,432 bytes (21.90625 KiB) |
| Asset SHA-256 | `cbf593c7ab7de0e32dd0fbef7390333158f288470b5238d2e07d6555343e3e68` |
| Family / typographic family (name IDs 1 / 16) | Matter Material Latin |
| Subfamily / typographic subfamily (name IDs 2 / 17) | Regular |
| Full name (name ID 4) | Matter Material Latin Regular |
| PostScript name (name ID 6) | MatterMaterialLatin-Regular |
| Unique identifier (name ID 3) | 1.000;Matter;MatterMaterialLatin-Regular |
| Version (name ID 5) | Version 1.000; upstream 3.052 |
| Weight / style | 400 / normal; no variable axes, bold or italic face |
| Encoded characters / total glyphs | 426 / 580, including layout/composite closure |
| Units per em / space advance | 1000 / 200 (unchanged) |
| Existing emitted fonts baseline | 105,632 bytes |
| Combined emitted font bytes at that baseline | 128,064 bytes |
| Unchanged emitted font ceiling / headroom | 131,072 bytes (128 KiB) / 3,008 bytes |

The baseline is verified against the two current source WOFF2 assets; the main
integration must check the actual Next.js production emission. The asset is
below the preferred 22 KiB target by 96 bytes. The full upstream source is not
included in this repository.

## Exact character coverage

Printable Basic Latin `U+0020-007E`, printable Latin-1 `U+00A0-00FF`, and all of
Latin Extended-A `U+0100-017F` are complete. There are also 63 combining marks
present in the source, capital sharp S `ẞ`, the source's supported General
Punctuation characters, the euro sign and trademark sign. ASCII control codes
and C1 controls are not encoded. This is the exact cmap, suitable for the main
integration's explicit `unicode-range`:

```text
U+0020-007E, U+00A0-017F, U+0300-030D, U+030F-0313, U+0315,
U+0318-0320, U+0323-032A, U+032C, U+032E-0332, U+0334,
U+0337-033D, U+0340, U+0342-0345, U+034F, U+0357-0358,
U+035C, U+035E-035F, U+0361, U+1E9E, U+2007, U+2009-200B,
U+2010-201E, U+2020-2023, U+2026, U+202F-2033, U+2035,
U+2039-203A, U+203C-203F, U+2044, U+2047-204A, U+20AC, U+2122
```

The source does not encode every code point in Combining Diacritical Marks or
General Punctuation; the recipe never invents absent glyphs. The exact gaps and
all 580 output glyph IDs with their original glyph names and mapped code points
are recorded in `scripts/fonts/material-latin.coverage.json` at the repository
root. Unencoded glyphs in that manifest are retained for composites, marks,
ligatures, fractions and localized shaping; they do not widen the cmap.

A trial including the source's 100 Latin Extended-B characters was already
25,832 bytes before the final `.notdef`/metadata finishing, above the 25,440-byte
remaining allowance. A wider trial adding the source's Latin Extended Additional
and currency glyphs was 29,044 bytes. Those blocks are omitted. No Greek,
Cyrillic, CJK, emoji or broad symbol coverage is claimed.

## Layout and integration

The static outline instance is pinned at `wght=400`, including interpolation of
its glyph outlines and metrics. The script retains `.notdef`'s visible outline,
composite dependencies, and the `GDEF`, `GPOS`, and `GSUB` tables. Retained features
are `kern`, `mark`, `mkmk`, `ccmp`, `liga`, `locl`, `dnom`, `numr`, and `frac`.
Optional small caps, stylistic/character alternates, oldstyle numerals and other
unrequested features are removed. Keeping all upstream optional features
produced a 38,072-byte core trial and could not fit the budget.

All output glyph outlines and horizontal metrics are checked against the full
static-400 source instance, as are the original vertical metrics. Space width
is unchanged: 200/1000 em. No compensating space glyph or CJK metric changes
are baked into this face. The application composes this subset directly with
its original material fallback stack; it adds no local metrics alias.
Declare this asset as weight `400`, style `normal`, and avoid synthesized bold
or italic. The asset contains neither of those styles.

## Provenance and reproducible build

Upstream project: <https://github.com/adobe-fonts/source-sans>. The exact input is
[the commit-pinned Adobe WOFF2](https://raw.githubusercontent.com/adobe-fonts/source-sans/ed1808970eb3c7301c9a523bee26473ba0bb62fa/WOFF2/VF/SourceSans3VF-Upright.ttf.woff2).
Save it locally as `SourceSans3VF-Upright.woff2`; despite the different filename,
the complete bytes match the recorded digest. The build does not resolve or
fetch an upstream branch.
The original font metadata credits Adobe and Paul D. Hunt and reports version
3.052. Copyright, designer, vendor, trademark and OFL records are retained. Only
legal attribution records retain the reserved name `Source`; all family, full,
unique and PostScript names use Matter's modified name. Variable metadata and
unused variation-instance names are removed.

| Input | Bytes | SHA-256 |
| --- | --- | --- |
| SourceSans3VF-Upright.woff2 | 170,188 | `5f16566f7a40d39b339ad26be151fa5a1ab1f0c2574c7a2e619765584a1acbd8` |
| SourceSans3-LICENSE.md | 4,486 | `56af9b9c6715597e458284a474dc118a50a4150e9d547c70f7b4a33c3e6a9328` |

Build tools: Python 3.14.7, FontTools 4.61.1, Brotli 1.2.0, uharfbuzz 0.53.0.
The exact HarfBuzz library version is also recorded in the coverage manifest.
These are temporary build/verification tools, not application dependencies.
Preserved source timestamps, deterministic table ordering, pinned tools and
hash-verified inputs make the font byte-reproducible. Use the recorded Python
version to reproduce the manifest metadata as well.

From the repository root, with the original inputs kept outside the checkout:

```sh
python3 -m venv /tmp/matter-material-font-venv
/tmp/matter-material-font-venv/bin/python -m pip install -r scripts/fonts/requirements.txt
/tmp/matter-material-font-venv/bin/python scripts/fonts/build-material-latin.py \
  --source /absolute/path/to/SourceSans3VF-Upright.woff2 \
  --license /absolute/path/to/SourceSans3-LICENSE.md
```

Installation may download the three pinned tools; the build itself needs no
network. It writes only the derived font, exact license copy and coverage
manifest. It rejects changed inputs or tool versions and an oversized result.
Use the same command with `--check` to rebuild in memory, verify all output
bytes and write nothing. `--output-dir` and `--coverage` allow an isolated
rebuild. All three output paths must be distinct and must not alias either input,
including through symlinks or existing hard links. Both build and `--check` reject
such aliases before writing any file; the coverage manifest cannot replace the
font or license and still report successful verification. Run the focused CLI
safety tests with the same environment:

```sh
/tmp/matter-material-font-venv/bin/python -B -m unittest discover -s scripts/fonts -p 'test_*.py' -v
```

Every build reopens the compressed deliverable and checks outlines,
naming, the static upright flags, full cmap, metrics, and 19,782 HarfBuzz shaping
comparisons against the full static source instance. Those comparisons include
every encoded code point, every ASCII letter pair, supported NFD decompositions,
EN/DE prose, stacked marks, quotes, spacing and default/disabled kerning and
ligatures, plus explicitly enabled fractions.

The app loads the subset through `next/font/local` with an explicit Unicode
range, no automatic Arial fallback and no preload. Material and its split
projection share the face; the existing interface font variables stay intact.
`npm run doctor` also verifies the delivered font and license digests against
the coverage receipt, and compares its character range with the loader's
literal declaration. This check uses the existing Node/TypeScript tooling;
Python and the upstream font are required only for a full rebuild. Run the
focused guard tests with `node --test scripts/check-material-font.test.mjs`.
Browser acceptance is recorded in `plans/active-tree-material.md`.
