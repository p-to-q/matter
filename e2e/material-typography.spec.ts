import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { MATTER_LOCALE } from "../features/matter/config/locales";
import { materialFilesCopy } from "../features/matter/components/material-files-copy";
import { settleLassoGeometry } from "./lasso-driver";

const ROOT = '[data-thought-text-id="thought_fixture_root"]';
const ORIGINAL_FACE = '"Hiragino Sans GB", "Hiragino Sans", "PingFang SC", "Source Han Sans SC", sans-serif';
const DESKTOP = { width: 1280, height: 800 };

// Compare each browser with its original stack without platform-specific goldens.
test.use({ viewport: DESKTOP, reducedMotion: "reduce" });

test("English and German material share Source Sans 3 at 400 across UI languages", async ({ page }) => {
  await page.goto("/matter");
  await page.evaluate(() => {
    const sample = document.createElement("div");
    sample.id = "material-latin-sample";
    sample.className = "spatial-thought__text";
    sample.style.cssText = "position:fixed;left:360px;top:80px;width:600px;z-index:1000;background:white";
    sample.innerHTML = '<span lang="en" id="material-en">Thought becomes tangible material.</span>' +
      '<span lang="de" id="material-de">Größere Räume öffnen neue Möglichkeiten.</span>' +
      Array.from("äöüÄÖÜßẞ", (letter, index) => `<span lang="de" id="material-german-${index}">${letter}</span>`).join("");
    document.body.append(sample);
  });

  let family: string | undefined;
  for (const locale of [null, "English", "Deutsch"] as const) {
    if (locale !== null) await changeLanguage(page, locale);
    await settleLassoGeometry(page);
    for (const selector of ["#material-en", "#material-de", ROOT]) {
      const style = await textStyle(page, selector);
      family ??= style.fontFamily;
      expect(style.fontFamily).toBe(family);
      expect(style.fontWeight).toBe("400");
    }
    for (const selector of ["#material-en", "#material-de"]) {
      const fonts = materialFonts(await platformFonts(page, selector));
      expect(fonts).toHaveLength(1);
      expect(fonts[0]!.glyphCount).toBeGreaterThan(0);
    }
  }
  for (let index = 0; index < Array.from("äöüÄÖÜßẞ").length; index += 1) {
    const fonts = await platformFonts(page, `#material-german-${index}`);
    expect(fonts).toHaveLength(1);
    expect(materialFonts(fonts)).toHaveLength(1);
    expect(fonts[0]!.glyphCount).toBeGreaterThan(0);
  }
  await page.locator("#material-latin-sample").evaluate((element) => element.remove());
  const root = page.locator(ROOT);
  await expect(root).toContainText("Vergangenheit");
  await settleLassoGeometry(page);
  await expect(root).toHaveAttribute("aria-pressed", "false");
  const before = await materialRangeReceipt(page);
  expect(before.lines.length, "German material wraps at 1280px").toBeGreaterThan(1);
  await root.click();
  await expect(root).toHaveAttribute("aria-pressed", "true");
  await settleLassoGeometry(page);
  expect(await materialRangeReceipt(page), "Whole-node selection preserves German wrapping").toEqual(before);
  const outline = page.locator('.material-address-layer[data-address-variant="structural"]');
  await expect(outline).toHaveAttribute("data-material-address-painted");
  // Simulate unavailable row paint: the inline fallback must stay visible and
  // must not change the canonical line boxes while it owns the address.
  await outline.evaluate((element) => {
    element.removeAttribute("data-material-address-painted");
    (element as HTMLElement).style.visibility = "hidden";
  });
  const fallback = root.locator(".spatial-thought__label");
  try {
    await expect(fallback).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(fallback).not.toHaveCSS("box-shadow", "none");
    expect(await materialRangeReceipt(page), "Multiline fallback is paint-only").toEqual(before);
    await test.info().attach("german-multiline-selection-fallback", {
      body: await root.screenshot({ path: test.info().outputPath("german-multiline-selection-fallback.png") }),
      contentType: "image/png",
    });
  } finally {
    await outline.evaluate((element) => {
      element.setAttribute("data-material-address-painted", "true");
      (element as HTMLElement).style.removeProperty("visibility");
    });
  }
  await selectFirstSegment(page);
  await settleLassoGeometry(page);
  const selected = await materialRangeReceipt(page);
  await expectProjectionParity(page, true);
  await page.locator('[data-tool-id="move"]').click();
  await page.locator(".matter-document").click({ position: { x: 40, y: 80 } });
  await expect(root).toHaveAttribute("aria-pressed", "false");
  await settleLassoGeometry(page);
  const deselected = await materialRangeReceipt(page);
  if (JSON.stringify(selected) !== JSON.stringify(before) || JSON.stringify(deselected) !== JSON.stringify(before)) {
    console.log("german-selection-geometry", JSON.stringify({ before, selected, deselected }));
  }
  expect(selected, "Selecting German material preserves its block and Text Range at 1280px").toEqual(before);
  expect(deselected, "Deselecting German material preserves its block and Text Range at 1280px").toEqual(before);
});

test("switching only material to the original stack leaves controls and sidebar unchanged", async ({ page }) => {
  await page.goto("/matter");
  await changeLanguage(page, "English");
  await settleLassoGeometry(page);
  await page.mouse.move(1270, 790);
  const selectors = [
    '[data-chrome-control="language"]',
    '[data-tool-id="move"]',
    ".material-files__context-title span",
    ".material-file__title",
  ];
  const captureChrome = () => captureInterfaceTypography(page, selectors);
  const before = await captureChrome();
  for (const receipt of before) expect(materialFonts(receipt.fonts)).toEqual([]);
  const variables = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return ["--matter-face", "--mono", "--header-face", "--display-face"].map((key) => style.getPropertyValue(key).trim());
  });
  expect(variables[0]).toBe(ORIGINAL_FACE);
  const material = await textStyle(page, ROOT);
  expect(materialFonts(await platformFonts(page, ROOT))).toHaveLength(1);

  await page.evaluate(() => document.documentElement.style.setProperty("--material-face", "var(--matter-face)"));
  await settleLassoGeometry(page);
  expect((await textStyle(page, ROOT)).fontFamily).toBe(ORIGINAL_FACE);
  expect(materialFonts(await platformFonts(page, ROOT))).toEqual([]);
  await expectSameInterfaceTypography(selectors, await captureChrome(), before);

  await page.evaluate(() => document.documentElement.style.removeProperty("--material-face"));
  await settleLassoGeometry(page);
  expect(await textStyle(page, ROOT)).toEqual(material);
  await expectSameInterfaceTypography(selectors, await captureChrome(), before);
  expect(await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return ["--matter-face", "--mono", "--header-face", "--display-face"].map((key) => style.getPropertyValue(key).trim());
  })).toEqual(variables);
  for (const selector of ["html", "body"]) {
    expect((await textStyle(page, selector)).fontFamily).not.toBe(material.fontFamily);
  }
});

for (const name of ["English", "Deutsch"] as const) {
  test(`${name} identity shares the material face while directory editing and settings keep interface fonts`, async ({ page }) => {
    await page.route("**/api/provider-session", async (route) => {
      expect(route.request().method()).toBe("GET");
      await route.fulfill({ json: {
        protocolVersion: "4", available: true, credentialPresent: false,
        resetRequired: false, credentialId: null, endpoint: null, expiresAt: null,
      } });
    });
    await page.goto("/matter");
    await changeLanguage(page, name);
    await settleLassoGeometry(page);
    const copy = materialFilesCopy(name === "English" ? MATTER_LOCALE.english : MATTER_LOCALE.german);
    const identity = ".material-files__profile-name";
    await expect(page.locator(identity)).toHaveText(copy.identityName);
    expect(await textStyle(page, identity)).toMatchObject({
      fontFamily: (await textStyle(page, ROOT)).fontFamily, fontSize: "14px", fontWeight: "400",
    });
    expect(materialFonts(await platformFonts(page, identity))).toHaveLength(1);
    await test.info().attach(`${name}-sidebar-identity`, {
      body: await page.locator(".material-files").screenshot(), contentType: "image/png",
    });
    await expectMaterialFontIsolation(page, [
      ".material-file__title", ".material-files__context-title span", ".material-files__profile-meta",
    ]);

    const title = page.locator(".material-files__context-title");
    await title.click();
    const canvasName = page.locator(".material-files__context-title-input");
    await canvasName.fill("Reading Räume — 2026");
    await expectMaterialFontIsolation(page, [".material-files__context-title-input"]);
    await canvasName.press("Escape");
    await expect(canvasName).toHaveCount(0);

    await page.locator(".material-file__open").first().press("F2");
    const rowName = page.locator(".material-file__rename");
    await rowName.fill("Reading Räume — 2026");
    await expectMaterialFontIsolation(page, [".material-file__rename"]);
    await rowName.press("Escape");
    await expect(rowName).toHaveCount(0);

    await page.getByRole("button", { name: copy.searchThoughts, exact: true }).click();
    const search = page.getByRole("searchbox", { name: copy.filterMaterialFiles, exact: true });
    await search.fill("a");
    await expectMaterialFontIsolation(page, [".material-files__search input", ".material-file__title"]);
    await search.press("Escape");
    await expect(search).toHaveCount(0);

    await page.getByRole("button", { name: copy.archive, exact: true }).click();
    await expect(page.locator(".material-files__archive")).toBeVisible();
    await expectMaterialFontIsolation(page, [".material-files__archive-note", ".material-files__archive-actions button"]);
    await page.locator(".material-files").getByRole("button", { name: copy.close, exact: true }).click();

    await page.locator('[data-chrome-control="settings"]').click();
    const apiTitle = name === "English" ? "Model API" : "Modell-API";
    const menu = page.getByRole("menu");
    await expect(menu).toBeVisible();
    await expectMaterialFontIsolation(page, ['[role="menu"] [role="menuitem"]']);
    await menu.getByRole("menuitem", { name: apiTitle, exact: true }).click();
    const dialog = page.getByRole("dialog", { name: apiTitle, exact: true });
    await expect(dialog.locator('input[name="endpoint"]')).toBeEnabled();
    // Material may rewrap behind the translucent dialog. Isolate foreground
    // glyph paint from that intentionally changing backdrop for pixel parity.
    await dialog.evaluate((element) => {
      element.style.background = "var(--chrome-sheet)";
      element.style.backdropFilter = "none";
    });
    await expectMaterialFontIsolation(page, [
      '[role="dialog"] h2', '[role="dialog"] label',
      '[role="dialog"] input[name="endpoint"]', '[role="dialog"] input[name="apiKey"]',
      '[role="dialog"] button[type="submit"]',
    ]);
  });
}

test("CJK identity keeps its original face, size and weight", async ({ page }) => {
  await page.goto("/matter");
  for (const language of ["简体中文", "繁體中文", "日本語"] as const) {
    await page.locator('[data-chrome-control="language"]').click();
    await page.getByRole("menuitemradio", { name: language, exact: true }).click();
    await settleLassoGeometry(page);
    const selector = ".material-files__profile-name";
    expect(await textStyle(page, selector)).toMatchObject({ fontFamily: ORIGINAL_FACE, fontSize: "13px", fontWeight: "600" });
    await expectMaterialFontIsolation(page, [selector, ".material-files__profile-meta"]);
  }
});

test("CJK glyphs, wrapping and block geometry survive Latin font settlement", async ({ page }) => {
  await page.goto("/matter");
  await settleLassoGeometry(page);
  const fixtureText = await page.locator("[data-thought-text-id]").allTextContents();
  expect(fixtureText.length).toBeGreaterThan(0);
  expect(fixtureText.join(""), "Default CJK material has no Latin glyphs requiring the subset")
    .not.toMatch(/\p{Script=Latin}/u);
  // Font status covers the whole document, including rendering-edge probes;
  // actual CJK glyph ownership and the absence of head preloading are distinct.
  const target = await readFile(resolve(process.cwd(), "public/matter-material/MatterMaterialLatin-Regular.woff2"));
  const preloads = await page.locator('head link[rel="preload"][as="font"]').evaluateAll((links) =>
    links.map((link) => (link as HTMLLinkElement).href));
  for (const url of preloads) {
    const response = await page.request.get(url);
    expect(response.ok(), `Font preload is readable: ${url}`).toBe(true);
    expect((await response.body()).equals(target), "The material Latin asset is not head-preloaded").toBe(false);
  }
  console.log("cjk-font-availability", JSON.stringify({
    initialStatus: await materialFontStatus(page),
    probeText: await page.locator("[data-typography-authority-probes] .spatial-thought__text").allTextContents(),
    fontPreloads: preloads.length,
  }));
  await page.evaluate(() => {
    const sample = document.createElement("section");
    sample.id = "material-cjk-sample";
    sample.lang = "zh-CN";
    sample.style.cssText = "position:fixed;left:40px;top:80px;width:620px;height:430px;padding:24px;z-index:1000;background:white;color:black";
    sample.innerHTML = '<div class="spatial-thought" style="position:static;width:100%">' +
      '<button id="material-cjk-root" class="spatial-thought__text">语言成为可以触摸的材料，思绪沿着纸面向下生长。我们保留尚未完成的想法，也保留重新理解它们的空间。</button></div>' +
      '<div class="spatial-thought" data-parent-id="synthetic" style="position:static;width:100%">' +
      '<button id="material-cjk-child" class="spatial-thought__text" lang="zh-TW">語言成為可以觸摸的材料，思緒沿著紙面向下生長。未完成的想法仍然保持原來的形狀。</button></div>' +
      '<div id="material-cjk-projection" class="language-split-projection" lang="ja" style="position:static;height:auto;opacity:1">言葉が触れられる素材になる。まだ終わっていない考えを、そのまま紙の上に置いておく。</div>';
    document.body.append(sample);
  });
  await page.evaluate(() => document.fonts.ready);
  const capture = async () => ({
    rects: await page.locator("#material-cjk-sample").evaluate((sample) =>
      Array.from(sample.querySelectorAll("button, .language-split-projection"), (element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const box = ({ x, y, width, height }: DOMRect) => ({ x, y, width, height });
        const lines = Array.from(range.getClientRects());
        // Compare line advances so a constant inline baseline offset after
        // Latin settlement does not mask a change to CJK line spacing.
        return {
          element: box(element.getBoundingClientRect()),
          lineHeight: getComputedStyle(element).lineHeight,
          lines: lines.map((rect) => rect.width),
          lineAdvances: lines.slice(1).map((rect, index) => rect.y - lines[index]!.y),
        };
      })),
    fonts: await Promise.all(["#material-cjk-root", "#material-cjk-child", "#material-cjk-projection"]
      .map(async (selector) => (await platformFonts(page, selector))
        .sort((left, right) => left.postScriptName.localeCompare(right.postScriptName)))),
    pixels: await page.screenshot({ clip: { x: 40, y: 80, width: 620, height: 430 }, animations: "disabled" }),
  });
  const material = await capture();
  expect(material.rects).toHaveLength(3);
  expect(material.rects[0]!.lines.length).toBeGreaterThan(1);
  await page.locator("#material-cjk-sample").evaluate((sample) =>
    (sample as HTMLElement).style.setProperty("--material-face", "var(--matter-face)"));
  await page.evaluate(() => document.fonts.ready);
  const original = await capture();
  await test.info().attach("cjk-material-stack", { body: material.pixels, contentType: "image/png" });
  await test.info().attach("cjk-original-stack", { body: original.pixels, contentType: "image/png" });
  for (const fonts of material.fonts) {
    expect(fonts.length).toBeGreaterThan(0);
    expect(materialFonts(fonts)).toEqual([]);
  }
  expect(original.fonts, "CJK platform font identities and glyph counts match the original stack")
    .toEqual(material.fonts);
  expect(original.rects, "CJK wrapping widths, line heights and block rectangles match the original stack")
    .toEqual(material.rects);
  await page.locator("#material-cjk-sample").evaluate((sample) =>
    (sample as HTMLElement).style.removeProperty("--material-face"));
  const restored = await capture();
  expect(restored.fonts).toEqual(material.fonts);
  expect(restored.rects).toEqual(material.rects);

  await page.evaluate(() => {
    const latin = document.createElement("div");
    latin.id = "material-latin-load";
    latin.className = "spatial-thought__text";
    latin.style.cssText = "position:fixed;left:800px;top:80px;width:400px;z-index:1000;background:white";
    latin.textContent = "Latin material loads the face.";
    document.body.append(latin);
  });
  await expect.poll(() => materialFontStatus(page)).toBe("loaded");
  await settleLassoGeometry(page);
  expect(materialFonts(await platformFonts(page, "#material-latin-load"))).toHaveLength(1);
  const loaded = await capture();
  await test.info().attach("cjk-loaded-material-stack", { body: loaded.pixels, contentType: "image/png" });
  expect(loaded.fonts, "Loaded Latin does not change CJK platform fonts or glyph counts").toEqual(original.fonts);
  expect(loaded.rects, "Loaded Latin preserves CJK wraps, block rectangles and successive line advances")
    .toEqual(original.rects);
  await page.locator("#material-cjk-sample").evaluate((sample) =>
    (sample as HTMLElement).style.setProperty("--material-face", "var(--matter-face)"));
  const loadedOriginal = await capture();
  expect(loaded.fonts).toEqual(loadedOriginal.fonts);
  expect(loaded.rects).toEqual(loadedOriginal.rects);
  await page.locator("#material-cjk-sample").evaluate((sample) =>
    (sample as HTMLElement).style.removeProperty("--material-face"));

  await page.evaluate(() => {
    const punctuation = document.createElement("div");
    punctuation.id = "material-cjk-punctuation";
    punctuation.className = "spatial-thought__text";
    punctuation.lang = "zh-CN";
    punctuation.style.cssText = "position:fixed;left:800px;top:180px;width:400px;z-index:1000;background:white";
    punctuation.innerHTML = '<span id="material-cjk-quote-open">“</span><span id="material-cjk-shared-han">中文</span>' +
      '<span id="material-cjk-quote-close">”</span><span id="material-cjk-dashes">——</span>' +
      '<span id="material-cjk-ellipses">……</span>';
    document.body.append(punctuation);
  });
  await settleLassoGeometry(page);
  await expect(page.locator("#material-cjk-punctuation")).toHaveText("“中文”——……");
  for (const selector of ["#material-cjk-quote-open", "#material-cjk-quote-close", "#material-cjk-dashes", "#material-cjk-ellipses"]) {
    const fonts = await platformFonts(page, selector);
    expect(fonts, `Covered punctuation in ${selector} has exactly one actual font`).toHaveLength(1);
    expect(materialFonts(fonts), `Covered punctuation in ${selector} uses the Latin subset`).toHaveLength(1);
    expect(fonts[0]!.glyphCount).toBeGreaterThan(0);
  }
  const hanFonts = await platformFonts(page, "#material-cjk-shared-han");
  expect(hanFonts.length).toBeGreaterThan(0);
  expect(hanFonts.every((font) => !font.isCustomFont), "Chinese glyphs use platform fallback").toBe(true);
  await page.locator("#material-cjk-punctuation").evaluate((sample) =>
    (sample as HTMLElement).style.setProperty("--material-face", "var(--matter-face)"));
  expect(await platformFonts(page, "#material-cjk-shared-han")).toEqual(hanFonts);
});

for (const outcome of ["delayed", "failed"] as const) {
  test(`${outcome} material WOFF settles current geometry and preserves pointer lasso`, async ({ page }) => {
    const target = await readFile(resolve(process.cwd(), "public/matter-material/MatterMaterialLatin-Regular.woff2"));
    let releaseFont!: () => void;
    const gate = new Promise<void>((resolveGate) => { releaseFont = resolveGate; });
    let intercepted = 0;
    await page.route(/\.woff2(?:\?|$)/u, async (route) => {
      const response = await route.fetch();
      if (!(await response.body()).equals(target)) {
        await route.fulfill({ response });
        return;
      }
      intercepted += 1;
      await gate;
      if (outcome === "failed") await route.abort("failed");
      else await route.fulfill({ response });
    });
    try {
      await page.goto("/matter", { waitUntil: "domcontentloaded" });
      await changeLanguage(page, "English");
      await expect.poll(() => intercepted).toBe(1);
      expect(await materialFontStatus(page)).toBe("loading");
      releaseFont();
      await settleLassoGeometry(page);
      expect(await materialFontStatus(page)).toBe(outcome === "failed" ? "error" : "loaded");
      await expect(page.locator(ROOT)).toBeVisible();
      expect(materialFonts(await platformFonts(page, ROOT)))
        .toHaveLength(outcome === "failed" ? 0 : 1);

      // A width cycle forces a fresh measurement. It must reproduce the
      // settlement publication rather than correct a cached fallback layout.
      const settled = await geometryReceipt(page);
      expect(settled.nodes.length).toBeGreaterThan(1);
      for (const node of settled.nodes) {
        expect(node.height).toBeGreaterThan(0);
        expect(node.labelFontSize).toBe(node.fontSize);
        expect(node.labelLineHeight).toBe(node.lineHeight);
      }
      await page.setViewportSize({ width: 1120, height: 800 });
      await settleLassoGeometry(page);
      await page.setViewportSize(DESKTOP);
      await settleLassoGeometry(page);
      expect(await geometryReceipt(page)).toEqual(settled);
      await selectFirstSegment(page);
      await expectProjectionParity(page, outcome === "delayed");
      const selected = await geometryReceipt(page);
      await page.setViewportSize({ width: 1120, height: 800 });
      await settleLassoGeometry(page);
      await page.setViewportSize(DESKTOP);
      await settleLassoGeometry(page);
      expect(await geometryReceipt(page), "Selected labels resolve the restored viewport size").toEqual(selected);
      await expectProjectionParity(page, outcome === "delayed");
    } finally {
      releaseFont();
    }
  });
}

async function comparePixels(actual: Buffer, control: Buffer, label: string) {
  const equal = actual.equals(control);
  if (!equal) {
    await test.info().attach(`${label}-actual`, { body: actual, contentType: "image/png" });
    await test.info().attach(`${label}-control`, { body: control, contentType: "image/png" });
  }
  return equal;
}

async function changeLanguage(page: Page, name: "English" | "Deutsch") {
  // The server's lang="en" changes in the preferences hydration effect. This
  // readiness signal stays usable while a material font response is held.
  await expect(page.locator("html")).toHaveAttribute("lang", new RegExp(`^(?:${Object.values(MATTER_LOCALE).join("|")})$`, "u"));
  const control = page.locator('[data-chrome-control="language"]');
  await expect(control).toBeVisible();
  await expect(control).toBeEnabled();
  if (await control.getAttribute("aria-expanded") !== "true") await control.click();
  await expect(control).toHaveAttribute("aria-expanded", "true");
  const option = page.getByRole("menuitemradio", { name, exact: true });
  await expect(option).toBeVisible();
  await option.click();
  await expect(page.locator("html")).toHaveAttribute("lang", name === "English" ? MATTER_LOCALE.english : MATTER_LOCALE.german);
}

async function captureInterfaceTypography(page: Page, selectors: readonly string[]) {
  const receipts = [];
  // Each screenshot temporarily disables page animations. Keep captures serial
  // so one capture cannot restore animations while another is still painting.
  for (const selector of selectors) {
    const element = page.locator(selector).first();
    await expect(element).toBeVisible();
    receipts.push({
      style: await textStyle(page, selector),
      bounds: await element.boundingBox(),
      fonts: await platformFonts(page, selector),
      pixels: await element.screenshot({ animations: "disabled" }),
    });
  }
  return receipts;
}

async function expectSameInterfaceTypography(
  selectors: readonly string[],
  actual: Awaited<ReturnType<typeof captureInterfaceTypography>>,
  expected: Awaited<ReturnType<typeof captureInterfaceTypography>>,
) {
  for (let index = 0; index < expected.length; index += 1) {
    const current = actual[index]!;
    const original = expected[index]!;
    expect(current.bounds, selectors[index]).toEqual(original.bounds);
    expect(current.style, selectors[index]).toEqual(original.style);
    expect(current.fonts, selectors[index]).toEqual(original.fonts);
    expect(await comparePixels(current.pixels, original.pixels, `chrome-${index}`),
      `Interface ${selectors[index]} pixels match the original stack`).toBe(true);
  }
}

async function expectMaterialFontIsolation(page: Page, selectors: readonly string[]) {
  await settleLassoGeometry(page);
  const before = await captureInterfaceTypography(page, selectors);
  for (const receipt of before) expect(materialFonts(receipt.fonts)).toEqual([]);
  try {
    await page.evaluate(() => document.documentElement.style.setProperty("--material-face", "var(--matter-face)"));
    await settleLassoGeometry(page);
    await expectSameInterfaceTypography(selectors, await captureInterfaceTypography(page, selectors), before);
  } finally {
    await page.evaluate(() => document.documentElement.style.removeProperty("--material-face"));
  }
  await settleLassoGeometry(page);
  await expectSameInterfaceTypography(selectors, await captureInterfaceTypography(page, selectors), before);
}

async function textStyle(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      fontFamily: style.fontFamily, fontWeight: style.fontWeight,
      fontSize: style.fontSize, lineHeight: style.lineHeight, letterSpacing: style.letterSpacing,
    };
  });
}

async function platformFonts(page: Page, selector: string) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send("DOM.enable");
    await session.send("CSS.enable");
    const { root } = await session.send("DOM.getDocument");
    const { nodeId } = await session.send("DOM.querySelector", { nodeId: root.nodeId, selector });
    expect(nodeId, `platform font target: ${selector}`).not.toBe(0);
    return (await session.send("CSS.getPlatformFontsForNode", { nodeId })).fonts;
  } finally {
    await session.detach();
  }
}

function materialFonts(fonts: Awaited<ReturnType<typeof platformFonts>>) {
  return fonts.filter((font) => font.isCustomFont && font.familyName === "Matter Material Latin" &&
    font.postScriptName === "MatterMaterialLatin-Regular");
}

async function materialFontStatus(page: Page) {
  return page.evaluate(() => {
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-material-latin").trim().replace(/["']/gu, "");
    return Array.from(document.fonts).find((font) => font.family.replace(/["']/gu, "") === family)?.status;
  });
}

async function geometryReceipt(page: Page) {
  return page.locator(".matter-canvas").evaluate((canvas) => ({
    width: (canvas as HTMLElement).style.getPropertyValue("--matter-canvas-width"),
    height: (canvas as HTMLElement).style.getPropertyValue("--matter-canvas-height"),
    nodes: Array.from(canvas.querySelectorAll<HTMLElement>("[data-layout-node-id]"), (node) => {
      const text = node.querySelector<HTMLElement>(".spatial-thought__text");
      if (text === null) throw new Error("Material measurement target is unavailable.");
      const label = text.querySelector(".spatial-thought__label");
      const style = getComputedStyle(text);
      const labelStyle = getComputedStyle(label ?? text);
      return {
        id: node.dataset.layoutNodeId, transform: node.style.transform,
        width: text.offsetWidth, height: text.offsetHeight,
        fontSize: style.fontSize, lineHeight: style.lineHeight,
        labelFontSize: labelStyle.fontSize, labelLineHeight: labelStyle.lineHeight,
      };
    }),
  }));
}

async function materialRangeReceipt(page: Page) {
  return page.locator(ROOT).evaluate((element) => {
    // Measure the same Text whether the canonical inline wrapper is present
    // before selection or introduced by selection, so rewrapping is observable.
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const text = walker.nextNode();
    if (!(text instanceof Text) || walker.nextNode() !== null) {
      throw new Error("Canonical material must contain one plain Text node.");
    }
    const box = ({ x, y, width, height }: DOMRect) => ({ x, y, width, height });
    const range = document.createRange();
    range.selectNodeContents(text);
    return {
      text: text.data,
      block: box(element.getBoundingClientRect()),
      lines: Array.from(range.getClientRects(), box),
    };
  });
}

async function selectFirstSegment(page: Page) {
  const root = page.locator(ROOT);
  await root.click();
  await expect(root).toHaveAttribute("aria-pressed", "true");
  await page.locator('[data-tool-id="lasso"]').click();
  await settleLassoGeometry(page);
  const point = await root.locator(".spatial-thought__label").evaluate((element) => {
    const text = element.firstChild;
    if (!(text instanceof Text)) throw new Error("Canonical material text is unavailable.");
    const end = text.data.search(/[,，。.;；:：!！?？]/u);
    if (end < 1) throw new Error("Seeded material's first punctuation segment is unavailable.");
    const range = document.createRange();
    range.setStart(text, 0);
    range.setEnd(text, end);
    const rect = Array.from(range.getClientRects()).sort((a, b) => b.width * b.height - a.width * a.height)[0];
    if (rect === undefined) throw new Error("Lasso fragment is unavailable.");
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  });
  await page.mouse.move(point.x - 11, point.y - 11);
  await page.mouse.down();
  await expect(page.locator(".lasso-layer")).toHaveAttribute("data-drawing", "true");
  await page.mouse.move(point.x + 11, point.y - 11, { steps: 5 });
  await page.mouse.move(point.x + 11, point.y + 11, { steps: 4 });
  await page.mouse.move(point.x - 11, point.y + 11, { steps: 5 });
  await page.mouse.move(point.x - 11, point.y - 11, { steps: 4 });
  await page.mouse.up();
  await expect(page.locator(".lasso-layer[data-selected=true]")).toBeVisible();
  await expect(page.locator(".stretch-handle")).toHaveCount(2);
  await expect(page.locator(".language-split-projection")).toHaveAttribute("data-preview-mode", "neutral");
}

async function expectProjectionParity(page: Page, custom: boolean) {
  expect(await textStyle(page, ".language-split-selected-copy")).toEqual(await textStyle(page, ROOT));
  const capture = () => page.evaluate((selector) => {
    const source = document.querySelector(`${selector} .spatial-thought__label`)?.firstChild;
    const projection = document.querySelector(".language-split-projection");
    const selected = projection?.querySelector(".language-split-selected-copy");
    const before = projection?.querySelector(".language-split-before-copy");
    if (!(source instanceof Text) || selected == null || before == null) {
      throw new Error("Selected material is unavailable.");
    }
    const start = before.textContent!.length;
    const selectedText = selected.textContent!;
    const end = start + selectedText.length;
    if (source.data.slice(start, end) !== selectedText) {
      throw new Error("Projection offsets do not reproduce the canonical selection.");
    }
    const range = document.createRange();
    range.setStart(source, start);
    range.setEnd(source, end);
    const copy = document.createRange();
    copy.selectNodeContents(selected);
    const rects = (value: Range) => Array.from(value.getClientRects(), ({ x, y, width, height }) => ({ x, y, width, height }));
    return { start, end, selectedText, source: rects(range), copy: rects(copy) };
  }, ROOT);
  const receipt = await capture();
  const mismatch = receipt.source.length !== receipt.copy.length || receipt.source.some((rect, index) => {
    const copy = receipt.copy[index];
    return copy === undefined || (["x", "y", "width", "height"] as const)
      .some((key) => Math.abs(rect[key] - copy[key]) > 1);
  });
  if (mismatch) {
    // Diagnose the same selected text with the pre-integration stack before
    // attributing an existing projection offset to the Latin font change.
    const previous = await page.evaluate(() => {
      const style = document.documentElement.style;
      const value = style.getPropertyValue("--material-face");
      const priority = style.getPropertyPriority("--material-face");
      style.setProperty("--material-face", "var(--matter-face)");
      return { value, priority };
    });
    let originalStack;
    try {
      await settleLassoGeometry(page);
      originalStack = await capture();
    } finally {
      await page.evaluate(({ value, priority }) => {
        const style = document.documentElement.style;
        if (value === "") style.removeProperty("--material-face");
        else style.setProperty("--material-face", value, priority);
      }, previous);
      await settleLassoGeometry(page);
    }
    const diagnostic = { materialStack: receipt, originalStack };
    console.log("material-projection-geometry", JSON.stringify(diagnostic));
    await test.info().attach("selected-material-geometry", {
      body: JSON.stringify(diagnostic, null, 2), contentType: "application/json",
    });
  }
  expect(receipt.source.length).toBeGreaterThan(0);
  expect(receipt.copy).toHaveLength(receipt.source.length);
  for (let index = 0; index < receipt.source.length; index += 1) {
    for (const key of ["x", "y", "width", "height"] as const) {
      expect(Math.abs(receipt.source[index]![key] - receipt.copy[index]![key]),
        `Selected material line ${index + 1}: ${key} in viewport CSS pixels`).toBeLessThanOrEqual(1);
    }
  }
  const source = await platformFonts(page, ROOT);
  const projection = await platformFonts(page, ".language-split-selected-copy");
  expect(materialFonts(source)).toHaveLength(custom ? 1 : 0);
  expect(materialFonts(projection)).toHaveLength(custom ? 1 : 0);
  expect(source.map((font) => font.postScriptName).sort()).toEqual(projection.map((font) => font.postScriptName).sort());
}
