import { expect, test, type Locator, type Page } from "@playwright/test";
import { fixtureMaterialFilesToggleName, fixtureUiCopy } from "./matter-ui-copy";
import { CANVAS_PREFERENCES_STORAGE_KEY } from "../features/matter/components/canvas-preferences";
import { MATTER_LOCALES } from "../features/matter/config/locales";
import { materialFilesCopy } from "../features/matter/components/material-files-copy";
import { addChildUnder } from "./under-driver";

const rootId = "matter_document_root_matter_fixture_rooted_01";
const firstBranchText = "我们怀念的也许不是一个真实存在过的过去，而是那个过去在今天仍然允许我们想象的其他生活。";
const searchText = "被允许想象的生活";

test("mode controls compensate CJK glyph metrics without enlarging archive actions", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");

  for (const locale of MATTER_LOCALES) {
    await page.evaluate(({ key, language }) => {
      localStorage.setItem(key, JSON.stringify({
        version: 1,
        language,
        leafFx: true,
        appearance: "auto",
      }));
    }, { key: CANVAS_PREFERENCES_STORAGE_KEY, language: locale });
    await page.reload();
    await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

    const copy = materialFilesCopy(locale);
    const sidebar = page.locator("aside.material-files");
    const expectedModeSize = locale === "en-US" || locale === "de-DE" ? "10px" : "12px";
    for (const name of [copy.searchThoughts, copy.select, copy.archive]) {
      await expect(sidebar.getByRole("button", { name, exact: true }))
        .toHaveCSS("font-size", expectedModeSize);
    }
    const controls = sidebar.locator(".material-files__controls");
    expect(await controls.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);

    await sidebar.getByRole("button", { name: copy.archive, exact: true }).click();
    await expect(sidebar.locator(".material-files__section-label"))
      .toHaveCSS("font-size", expectedModeSize);
    await expect(sidebar.getByRole("button", { name: copy.close, exact: true }))
      .toHaveCSS("font-size", expectedModeSize);
    await expect(sidebar.getByRole("button", { name: copy.archiveExportCopy, exact: true }))
      .toHaveCSS("font-size", "9px");
    await expect(sidebar.getByRole("button", { name: copy.archiveImportCopy, exact: true }))
      .toHaveCSS("font-size", "9px");
    expect(await controls.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  }
});

async function expectIndexCameraMotion(
  world: Locator,
  action: () => Promise<void>,
): Promise<void> {
  await world.evaluate((element) => {
    delete element.dataset.e2eIndexCameraTransition;
    element.addEventListener("transitionrun", (event) => {
      if (
        event instanceof TransitionEvent &&
        event.target === element &&
        event.propertyName === "transform" &&
        element.dataset.cameraMotion === "index"
      ) {
        element.dataset.e2eIndexCameraTransition = "transform";
      }
    }, { once: true });
  });
  await action();
  // `data-camera-motion` is intentionally removed on transitionend. Record
  // the matching transition before clicking so a loaded worker cannot make a
  // correct short camera motion disappear between actionability and polling.
  await expect(world).toHaveAttribute("data-e2e-index-camera-transition", "transform");
}

test("the index marks the path above the active passage without selecting it", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const sidebar = page.locator("aside.material-files");
  const rows = sidebar.locator(".material-file");
  await expect(sidebar).toHaveAttribute("data-open", "true");
  await expect(sidebar).not.toHaveAttribute("data-projection-stale", "true");
  await expect(rows).toHaveCount(10);
  const deepIndex = await rows.evaluateAll((elements) =>
    elements.findIndex((element) => Number((element as HTMLElement).style.getPropertyValue("--material-file-depth")) >= 2));
  if (deepIndex < 0) throw new Error("index path fixture needs a passage two levels down");
  await rows.nth(deepIndex).locator(".material-file__open").click();

  const active = rows.nth(deepIndex);
  await expect(active).toHaveAttribute("data-active", "true");
  await expect(active).not.toHaveAttribute("data-in-lineage", "true");

  const path = page.locator("aside.material-files .material-file[data-in-lineage='true']");
  await expect.poll(() => path.count()).toBeGreaterThan(0);
  for (const row of await path.all()) {
    await expect(row).not.toHaveAttribute("aria-selected", "true");
    await expect(row).not.toHaveAttribute("aria-current", "page");
    await expect(row.locator(".material-file__title")).toHaveCSS("text-decoration-line", "underline");
  }
  await expect(active.locator(".material-file__title")).toHaveCSS("text-decoration-line", "none");
});

test("an index passage lands at the browser's visual centre, including a repeated click", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const row = page.locator("aside.material-files .material-file").nth(8);
  const world = page.locator(".matter-world");
  const nodeId = await row.getAttribute("data-node-id");
  if (nodeId === null) throw new Error("index centring fixture is missing");
  await expectIndexCameraMotion(world, () => row.locator(".material-file__open").click());
  await expectThoughtAtVisualCentre(page, nodeId);
  await expect(world).not.toHaveAttribute("data-camera-motion", "index");

  const shell = page.locator("main.matter-shell");
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();
  const paper = await page.locator(".matter-document").boundingBox();
  if (paper === null) throw new Error("canvas pan receipt is missing");
  await page.mouse.move(paper.x + paper.width * .7, paper.y + paper.height * .3);
  await page.mouse.down();
  await page.mouse.move(paper.x + paper.width * .7 + 90, paper.y + paper.height * .3 + 60, { steps: 5 });
  await page.mouse.up();
  await expect.poll(async () => Number(await shell.getAttribute("data-viewport-x")))
    .not.toBe(0);

  await expectIndexCameraMotion(world, () => row.locator(".material-file__open").click());
  await expectThoughtAtVisualCentre(page, nodeId);
  await expect(world).not.toHaveAttribute("data-camera-motion", "index");

  const target = page.locator(`[data-layout-node-id="${nodeId}"] .spatial-thought__text`);
  await target.evaluate((element) => {
    element.style.width = "300px";
    // The material size token also owns its transient selection label.
    element.style.setProperty("--material-font-size", "64px");
  });
  await row.locator(".material-file__open").click();
  await expectThoughtAtVisualCentre(page, nodeId);
  expect(Number(await shell.getAttribute("data-viewport-zoom"))).toBeLessThan(1);
  const fitReceipt = await target.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const viewport = window.visualViewport;
    return {
      height: rect.height,
      viewportHeight: viewport?.height ?? window.innerHeight,
      viewportWidth: viewport?.width ?? window.innerWidth,
      width: rect.width,
    };
  });
  expect(fitReceipt.width).toBeLessThanOrEqual(fitReceipt.viewportWidth * .88 + 1);
  expect(fitReceipt.height).toBeLessThanOrEqual(fitReceipt.viewportHeight * .88 + 1);
});

test("index navigation restores only undersized material type to its readability floor", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();

  const shell = page.locator("main.matter-shell");
  await page.locator(".matter-document").dispatchEvent("wheel", {
    bubbles: true,
    cancelable: true,
    clientX: 700,
    clientY: 400,
    ctrlKey: true,
    deltaMode: 0,
    deltaY: 2_000,
  });
  await expect(shell).toHaveAttribute("data-viewport-zoom", "0.6");

  const row = page.locator("aside.material-files .material-file").nth(8);
  const nodeId = await row.getAttribute("data-node-id");
  if (nodeId === null) throw new Error("readability-floor fixture is missing");
  await row.locator(".material-file__open").click();
  await expectThoughtAtVisualCentre(page, nodeId);
  await expect(shell).toHaveAttribute("data-viewport-zoom", "0.883");

  const target = page.locator(`[data-layout-node-id="${nodeId}"] .spatial-thought__text`);
  const firstReceipt = await target.evaluate((element) => {
    const world = element.closest(".matter-world");
    if (!(world instanceof HTMLElement)) throw new Error("readability world is missing");
    return Number.parseFloat(getComputedStyle(element).fontSize) *
      new DOMMatrixReadOnly(getComputedStyle(world).transform).a;
  });
  expect(firstReceipt).toBeGreaterThanOrEqual(15);
  expect(firstReceipt).toBeLessThan(15.1);

  await row.locator(".material-file__open").click();
  await expectThoughtAtVisualCentre(page, nodeId);
  await expect(shell).toHaveAttribute("data-viewport-zoom", "0.883");
});

test("index navigation respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();
  await page.locator(".matter-document").dispatchEvent("wheel", {
    bubbles: true,
    cancelable: true,
    clientX: 700,
    clientY: 400,
    ctrlKey: true,
    deltaMode: 0,
    deltaY: 2_000,
  });
  await expect(page.locator("main.matter-shell")).toHaveAttribute("data-viewport-zoom", "0.6");
  const row = page.locator("aside.material-files .material-file").nth(8);
  const nodeId = await row.getAttribute("data-node-id");
  if (nodeId === null) throw new Error("reduced-motion centring fixture is missing");
  await row.locator(".material-file__open").click();
  await expect(page.locator(".matter-world")).not.toHaveAttribute("data-camera-motion", "index");
  await expect(page.locator("main.matter-shell")).toHaveAttribute("data-viewport-zoom", "0.883");
  await expectThoughtAtVisualCentre(page, nodeId);
});

test("a manual Pan gesture takes over the camera at its rendered mid-flight position", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();

  const row = page.locator("aside.material-files .material-file").nth(8);
  const world = page.locator(".matter-world");
  await world.evaluate((element) => {
    let attempts = 0;
    const freezeAtMidpoint = () => {
      attempts += 1;
      const transition = element.getAnimations().find((animation) =>
        animation instanceof CSSTransition && animation.transitionProperty === "transform");
      if (transition === undefined) {
        if (attempts < 8) requestAnimationFrame(freezeAtMidpoint);
        else (element as HTMLElement).dataset.e2eCameraFrozen = "missing";
        return;
      }
      transition.pause();
      const endTime = Number(transition.effect?.getComputedTiming().endTime ?? 0);
      if (!(endTime > 0)) {
        (element as HTMLElement).dataset.e2eCameraFrozen = "invalid";
        return;
      }
      transition.currentTime = endTime / 2;
      (element as HTMLElement).dataset.e2eCameraFrozen = "true";
    };
    const observer = new MutationObserver(() => {
      if (element.getAttribute("data-camera-motion") !== "index") return;
      observer.disconnect();
      requestAnimationFrame(freezeAtMidpoint);
    });
    observer.observe(element, { attributeFilter: ["data-camera-motion"] });
  });
  await row.locator(".material-file__open").click();
  await expect(world).toHaveAttribute("data-camera-motion", "index");
  // The observer is installed before click because an action can return after
  // a short transition has already settled on a loaded host.
  await expect(world).toHaveAttribute("data-e2e-camera-frozen", "true");
  await page.evaluate(() => new Promise<void>((resolve) =>
    requestAnimationFrame(() => resolve())));

  const paper = await page.locator(".matter-document").boundingBox();
  if (paper === null) throw new Error("camera handoff paper is missing");
  await page.mouse.move(paper.x + paper.width * .85, paper.y + paper.height * .15);
  const before = await page.locator("main.matter-shell").evaluate((shell) => {
    const worldElement = shell.querySelector<HTMLElement>(".matter-world");
    if (worldElement === null) throw new Error("camera handoff world is missing");
    const matrix = new DOMMatrixReadOnly(getComputedStyle(worldElement).transform);
    return {
      finalX: Number((shell as HTMLElement).dataset.viewportX),
      finalY: Number((shell as HTMLElement).dataset.viewportY),
      renderedX: matrix.e,
      renderedY: matrix.f,
    };
  });
  expect(Math.hypot(before.finalX - before.renderedX, before.finalY - before.renderedY))
    .toBeGreaterThan(20);

  await page.evaluate(() => {
    const shell = document.querySelector<HTMLElement>("main.matter-shell");
    if (shell === null) throw new Error("camera handoff shell is missing");
    document.addEventListener("pointerdown", () => {
      const worldElement = shell.querySelector<HTMLElement>(".matter-world");
      if (worldElement === null) throw new Error("camera handoff world is missing");
      const matrix = new DOMMatrixReadOnly(getComputedStyle(worldElement).transform);
      shell.dataset.e2ePointerDownRenderedX = String(matrix.e);
      shell.dataset.e2ePointerDownRenderedY = String(matrix.f);
    }, { capture: true, once: true });
  });
  await page.mouse.down();
  await expect(world).not.toHaveAttribute("data-camera-motion", "index");
  const handedOff = await page.locator("main.matter-shell").evaluate((shell) => ({
    x: Number((shell as HTMLElement).dataset.viewportX),
    y: Number((shell as HTMLElement).dataset.viewportY),
    renderedAtPointerDownX: Number((shell as HTMLElement).dataset.e2ePointerDownRenderedX),
    renderedAtPointerDownY: Number((shell as HTMLElement).dataset.e2ePointerDownRenderedY),
  }));
  expect(Math.hypot(
    handedOff.x - handedOff.renderedAtPointerDownX,
    handedOff.y - handedOff.renderedAtPointerDownY,
  ))
    .toBeLessThan(16);
  await page.mouse.up();
});

for (const viewport of [
  { name: "compact", width: 390, height: 844 },
  { name: "tablet", width: 834, height: 1112 },
]) {
  test(`overlay index navigation returns to the reading centre at ${viewport.name} width`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/matter");
    await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
    await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();
    await page.locator(".matter-document").dispatchEvent("wheel", {
      bubbles: true,
      cancelable: true,
      clientX: 200,
      clientY: 430,
      ctrlKey: true,
      deltaMode: 0,
      deltaY: 2_000,
    });
    await expect(page.locator("main.matter-shell")).toHaveAttribute("data-viewport-zoom", "0.6");
    const sidebar = page.locator("aside.material-files");
    await page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFiles }).click();
    await expect(sidebar).toHaveAttribute("data-open", "true");
    const row = sidebar.locator(".material-file").nth(8);
    const nodeId = await row.getAttribute("data-node-id");
    if (nodeId === null) throw new Error("narrow attention fixture is missing");
    await row.locator(".material-file__open").click();
    await expect(page.locator("main.matter-shell")).toHaveAttribute("data-viewport-zoom", "0.883");

    await expect.poll(async () => page.locator(
      `[data-layout-node-id="${nodeId}"] .spatial-thought__text`,
    ).evaluate((element) => {
      const target = element.getBoundingClientRect();
      const drawer = document.querySelector("aside.material-files")!.getBoundingClientRect();
      const visual = window.visualViewport;
      const expectedX = (visual?.offsetLeft ?? 0) +
        (visual?.width ?? window.innerWidth) / 2 + drawer.width;
      const expectedY = (visual?.offsetTop ?? 0) + (visual?.height ?? window.innerHeight) / 2;
      return Math.max(
        Math.abs(target.left + target.width / 2 - expectedX),
        Math.abs(target.top + target.height / 2 - expectedY),
      );
    })).toBeLessThanOrEqual(1);

    const shell = page.locator("main.matter-shell");
    const cameraBeforeClose = await shell.evaluate((element) => ({
      x: element.getAttribute("data-viewport-x"),
      y: element.getAttribute("data-viewport-y"),
      zoom: element.getAttribute("data-viewport-zoom"),
    }));
    await page.getByRole("button", { name: fixtureUiCopy.materialFiles.hideMaterialFiles }).click();
    await expect(sidebar).not.toHaveAttribute("data-open", "true");
    await expectThoughtAtVisualCentre(page, nodeId);
    expect(await shell.evaluate((element) => ({
      x: element.getAttribute("data-viewport-x"),
      y: element.getAttribute("data-viewport-y"),
      zoom: element.getAttribute("data-viewport-zoom"),
    }))).toEqual(cameraBeforeClose);
  });
}

test("the narrow index is clipped by the paper and pushes material without mutating its camera", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const shell = page.locator("main.matter-shell");
  const paper = page.locator(".matter-document");
  const clip = page.locator(".material-files__clip");
  const sidebar = page.locator("aside.material-files");
  const plane = page.locator(".matter-material-plane");
  const text = page.locator(".spatial-thought__text").first();
  const toggle = page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFiles });
  const cameraBefore = await shell.evaluate((element) => ({
    x: element.getAttribute("data-viewport-x"),
    y: element.getAttribute("data-viewport-y"),
    zoom: element.getAttribute("data-viewport-zoom"),
  }));
  const paperBefore = await paper.boundingBox();
  const planeBefore = await plane.boundingBox();
  const textBefore = await text.boundingBox();
  if (paperBefore === null || planeBefore === null || textBefore === null) {
    throw new Error("narrow paper geometry is not visible");
  }

  await toggle.click();
  await expect(sidebar).toHaveAttribute("data-open", "true");
  await expect.poll(async () => {
    const [currentPlane, currentSidebar] = await Promise.all([plane.boundingBox(), sidebar.boundingBox()]);
    if (currentPlane === null || currentSidebar === null) return Number.NaN;
    return currentPlane.x - planeBefore.x - currentSidebar.width;
  }).toBeCloseTo(0, 1);

  const [paperOpen, clipOpen, sidebarOpen, planeOpen, textOpen] = await Promise.all([
    paper.boundingBox(),
    clip.boundingBox(),
    sidebar.boundingBox(),
    plane.boundingBox(),
    text.boundingBox(),
  ]);
  if (paperOpen === null || clipOpen === null || sidebarOpen === null || planeOpen === null || textOpen === null) {
    throw new Error("open narrow index geometry is not visible");
  }
  expect(paperOpen.x).toBeCloseTo(paperBefore.x, 1);
  expect(paperOpen.y).toBeCloseTo(paperBefore.y, 1);
  expect(paperOpen.width).toBeCloseTo(paperBefore.width, 1);
  expect(paperOpen.height).toBeCloseTo(paperBefore.height, 1);
  expect(clipOpen.x).toBeCloseTo(paperOpen.x, 1);
  expect(clipOpen.y).toBeCloseTo(paperOpen.y, 1);
  expect(clipOpen.width).toBeCloseTo(paperOpen.width, 1);
  expect(clipOpen.height).toBeCloseTo(paperOpen.height, 1);
  expect(sidebarOpen.x).toBeCloseTo(paperOpen.x, 1);
  expect(sidebarOpen.y).toBeCloseTo(paperOpen.y, 1);
  expect(sidebarOpen.height).toBeCloseTo(paperOpen.height, 1);
  expect(sidebarOpen.width).toBeCloseTo(304, 1);
  expect(planeOpen.x - planeBefore.x).toBeCloseTo(sidebarOpen.width, 1);
  expect(textOpen.x - textBefore.x).toBeCloseTo(sidebarOpen.width, 1);
  expect(await clip.evaluate((element) => getComputedStyle(element).borderTopLeftRadius)).toBe("16px");
  expect(await paper.evaluate((element) => getComputedStyle(element).borderTopLeftRadius)).toBe("16px");
  expect(await page.evaluate(({ x, y }) => {
    return document.elementFromPoint(x, y)?.closest("aside.material-files") !== null;
  }, { x: paperOpen.x + 1, y: paperOpen.y + 1 })).toBe(false);
  expect(await shell.evaluate((element) => ({
    x: element.getAttribute("data-viewport-x"),
    y: element.getAttribute("data-viewport-y"),
    zoom: element.getAttribute("data-viewport-zoom"),
  }))).toEqual(cameraBefore);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  await text.focus();
  const lens = page.locator("[data-node-action-lens]");
  await expect(lens).toBeVisible();
  expect(await lens.evaluate((element) => {
    const lensRect = element.getBoundingClientRect();
    const paperRect = element.closest(".matter-document")!.getBoundingClientRect();
    return lensRect.left >= paperRect.left - 1 && lensRect.right <= paperRect.right + 1;
  })).toBe(true);

  // Programmatic activation preserves text focus, keeping the render-edge lens
  // alive across the inverse disclosure so its coordinate contract is proved.
  await page.locator(".material-files-toggle").evaluate((button: HTMLButtonElement) => button.click());
  await expect(sidebar).not.toHaveAttribute("data-open", "true");
  await expect.poll(async () => (await plane.boundingBox())?.x ?? Number.NaN)
    .toBeCloseTo(planeBefore.x, 1);
  expect((await text.boundingBox())?.x ?? Number.NaN).toBeCloseTo(textBefore.x, 1);
  await expect(lens).toBeVisible();
  expect(await lens.evaluate((element) => {
    const lensRect = element.getBoundingClientRect();
    const paperRect = element.closest(".matter-document")!.getBoundingClientRect();
    return lensRect.left >= paperRect.left - 1 && lensRect.right <= paperRect.right + 1;
  })).toBe(true);
});

test("the shared drawer width adapts at 320px and clears cleanly at the dock boundary", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const plane = page.locator(".matter-material-plane");
  const sidebar = page.locator("aside.material-files");
  const planeClosed = await plane.boundingBox();
  if (planeClosed === null) throw new Error("320px material plane is not visible");
  await page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFiles }).click();
  await expect(sidebar).toHaveAttribute("data-open", "true");
  await expect.poll(async () => {
    const [planeBox, sidebarBox] = await Promise.all([plane.boundingBox(), sidebar.boundingBox()]);
    if (planeBox === null || sidebarBox === null) return Number.NaN;
    return planeBox.x - planeClosed.x - sidebarBox.width;
  }).toBeCloseTo(0, 1);
  expect((await sidebar.boundingBox())?.width).toBeCloseTo(256, 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await expect(sidebar).toHaveCSS("background-color", "rgba(245, 245, 242, 0.98)");
  await expect(sidebar).toHaveCSS("border-right-width", "0px");
  await expect(sidebar).toHaveCSS("border-top-right-radius", "0px");
  await expect(sidebar).toHaveCSS("border-bottom-right-radius", "0px");
  await expect(sidebar).toHaveCSS("box-shadow", "none");

  await page.setViewportSize({ width: 960, height: 700 });
  await expect(page.locator(".material-files-toggle")).toHaveCount(0);
  await expect(plane).toHaveCSS("transform", "none");
  await expect(sidebar).toHaveAttribute("data-open", "true");

  await page.setViewportSize({ width: 959, height: 700 });
  await expect(page.locator(".material-files-toggle")).toHaveCount(1);
  await expect(sidebar).not.toHaveAttribute("data-open", "true");
  await expect(sidebar).toHaveCSS("border-right-width", "0px");
  await expect(sidebar).toHaveCSS("border-top-right-radius", "0px");
  await expect(sidebar).toHaveCSS("border-bottom-right-radius", "0px");
  await expect.poll(async () => {
    const [planeBox, paperBox] = await Promise.all([
      plane.boundingBox(),
      page.locator(".matter-document").boundingBox(),
    ]);
    return planeBox === null || paperBox === null ? Number.NaN : planeBox.x - paperBox.x;
  }).toBeCloseTo(1, 1);
});

test("pointer-centred wheel zoom uses the translated material plane as its origin", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.canvasPan, exact: true }).click();
  const plane = page.locator(".matter-material-plane");
  const planeClosed = await plane.boundingBox();
  if (planeClosed === null) throw new Error("wheel anchor plane is not visible");
  await page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFiles }).click();
  await expect.poll(async () => (await plane.boundingBox())?.x ?? Number.NaN)
    .toBeCloseTo(planeClosed.x + 304, 1);

  const paperBox = await page.locator(".matter-document").boundingBox();
  if (paperBox === null) throw new Error("wheel anchor paper is not visible");
  const anchor = {
    x: paperBox.x + paperBox.width - 24,
    y: paperBox.y + paperBox.height / 2,
  };
  const readAnchor = async () => page.locator("main.matter-shell").evaluate((shell, point) => {
    const planeRect = document.querySelector(".matter-material-plane")!.getBoundingClientRect();
    const x = Number((shell as HTMLElement).dataset.viewportX);
    const y = Number((shell as HTMLElement).dataset.viewportY);
    const zoom = Number((shell as HTMLElement).dataset.viewportZoom);
    return {
      worldX: (point.x - planeRect.left - x) / zoom,
      worldY: (point.y - planeRect.top - y) / zoom,
      zoom,
    };
  }, anchor);
  const before = await readAnchor();
  await page.locator(".matter-document").dispatchEvent("wheel", {
    bubbles: true,
    cancelable: true,
    clientX: anchor.x,
    clientY: anchor.y,
    ctrlKey: true,
    deltaMode: 0,
    deltaY: -320,
  });
  await expect.poll(async () => (await readAnchor()).zoom).not.toBe(before.zoom);
  const after = await readAnchor();
  expect(after.worldX).toBeCloseTo(before.worldX, 5);
  expect(after.worldY).toBeCloseTo(before.worldY, 5);
});

for (const viewport of [
  { name: "laptop", width: 1280, height: 800 },
  { name: "narrow", width: 390, height: 844 },
]) {
  test(`the material index arrives expanded, steps by depth, and copies authored material at ${viewport.name} width`, async ({
    context,
    page,
  }) => {
    // One continuous document journey owns directory geometry, disclosure,
    // local context, persistence, search, selection, archive, and reload. Keep
    // every action assertion bounded while giving the whole receipt room to run.
    // A child is spoken through the Under mark, so two voice round trips are included.
    test.setTimeout(120_000);
    const browserErrors: string[] = [];
    page.on("pageerror", (error) => browserErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") browserErrors.push(message.text());
    });
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize(viewport);
    await page.goto("/matter");
    await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

    const sidebar = page.locator("aside.material-files");
    const rows = sidebar.locator(".material-file");
    const contextRow = sidebar.locator(".material-files__context");
    const contextTitle = sidebar.locator(".material-files__context-title");
    const toggle = page.getByRole("button", { name: fixtureMaterialFilesToggleName });
    const setSidebarOpen = async (open: boolean) => {
      if ((await toggle.first().getAttribute("aria-expanded")) !== String(open)) {
        await toggle.first().click();
      }
      if (open) await expect(sidebar).toHaveAttribute("data-open", "true");
      else await expect(sidebar).not.toHaveAttribute("data-open", "true");
    };
    const clickTool = async (button: Locator) => {
      if (viewport.name === "narrow") await setSidebarOpen(false);
      await button.click();
      if (viewport.name === "narrow") await setSidebarOpen(true);
    };

    if (viewport.name === "laptop") {
      // At desk widths the index is part of the shell: the gutter is already
      // reserved for it, so there is nothing to open and no handle to carry.
      await expect(toggle).toHaveCount(0);
      await expect(sidebar).toHaveAttribute("data-open", "true");
    } else {
      await expect(toggle).toHaveCount(1);
      await setSidebarOpen(true);
    }

    await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");
    await expect(sidebar).toHaveAttribute("data-mode", "browse");
    await expect(sidebar.getByRole("checkbox")).toHaveCount(0);
    await expect(sidebar.locator(".material-files__footer")).toHaveCount(0);
    const identity = sidebar.locator(".material-files__profile");
    await expect(identity).toContainText("采石者");
    await expect(identity).toContainText("仅存于这台设备");
    await expect(identity.locator(".pixel-identicon")).toBeVisible();
    await expect(identity.getByRole("button")).toHaveCount(0);

    if (viewport.name === "narrow") {
      await expect(page.locator(".tool-rail")).toBeHidden();
      const drawer = await sidebar.boundingBox();
      expect(drawer).not.toBeNull();
      // CSS layout resolves to fractional device pixels in Chromium.
      expect(drawer!.width).toBeLessThanOrEqual(304.1);
      expect(viewport.width - (drawer!.x + drawer!.width)).toBeGreaterThanOrEqual(54.9);
    }

    // The title is document metadata; the opening passage is still selectable
    // first-level material and may share its wording with that metadata.
    await expect(contextRow).toHaveAttribute("data-node-id", rootId);
    await expect(rows).toHaveCount(10);
    await expect(sidebar.getByRole("tree", { name: fixtureUiCopy.materialFiles.materialTree(10) })).toHaveCount(1);
    await expect(sidebar.getByRole("treeitem")).toHaveCount(10);
    const accessibleHierarchy = await rows.evaluateAll((elements) => elements.map((row) => ({
      level: Number(row.getAttribute("aria-level")),
      position: Number(row.getAttribute("aria-posinset")),
      setSize: Number(row.getAttribute("aria-setsize")),
    })));
    expect(new Set(accessibleHierarchy.map(({ level }) => level))).toEqual(new Set([1, 2, 3]));
    expect(accessibleHierarchy.every(({ position, setSize }) =>
      position >= 1 && position <= setSize,
    )).toBe(true);
    await expect(sidebar.locator(".material-file__context-control")).toHaveCount(10);
    if (viewport.name === "narrow") {
      const browseActionTargets = await sidebar.locator(
        ".material-file__structure-control:not(:disabled), .material-file__context-control:not(:disabled)",
      ).evaluateAll((targets) => targets.map((target) => {
        const rect = target.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      }));
      expect(browseActionTargets.length).toBeGreaterThan(0);
      for (const target of browseActionTargets) {
        // Chromium can resolve a declared 48px track a fraction below its CSS
        // value after the translated drawer lands on a device-pixel boundary.
        expect(target.width).toBeCloseTo(48, 1);
        expect(target.height).toBeCloseTo(48, 1);
      }
    }
    const activeReceiptRow = rows.first();
    await activeReceiptRow.evaluate((element) => element.setAttribute("data-active", "true"));
    await expect(activeReceiptRow.locator(".material-file__context-control--set-aside")).toHaveCSS("opacity", "0");
    await expect(activeReceiptRow.locator(".material-file__context-control--set-aside")).toHaveCSS("pointer-events", "none");
    await activeReceiptRow.evaluate((element) => element.removeAttribute("data-active"));
    await expect(sidebar.locator(".material-files__tree-guide")).not.toHaveCount(0);
    // Sibling guides remain directed arrow-to-control relations. The final
    // expanded sibling adds one branch-scope tail to its own last descendant;
    // it is not a child connector and it never uses the viewport as authority.
    const fixtureBranchId = await rows.nth(0).getAttribute("data-node-id");
    if (fixtureBranchId === null) throw new Error("fixture branch is missing");
    const browseTitleInset = await rows.nth(0).evaluate((row) => {
      const title = row.querySelector<HTMLElement>(".material-file__title");
      if (title === null) throw new Error("fixture title is missing");
      return title.getBoundingClientRect().x - row.getBoundingClientRect().x;
    });
    await expect(sidebar.locator(`[data-guide-parent="${fixtureBranchId}"]`)).toHaveCount(3);
    await expect(sidebar.locator(
      `[data-guide-parent="${fixtureBranchId}"][data-guide-kind="branch-tail"]`,
    )).toHaveCount(1);
    // Every edge begins below its source disclosure. Sibling relations stop
    // above the next control; the tail turns at its last descendant's centre.
    const guideAlignment = await sidebar.locator(".material-files__tree-guide").evaluateAll((guides) => {
      const rows = Array.from(document.querySelectorAll<HTMLElement>(".material-files .material-file"));
      return guides.map((guide) => {
        const from = Number(guide.getAttribute("data-guide-from"));
        const to = Number(guide.getAttribute("data-guide-to"));
        const kind = guide.getAttribute("data-guide-kind");
        const fromControl = rows[from]?.querySelector<HTMLElement>(
          ".material-file__structure-control[data-structure-action='expanded'], .material-file__structure-control[data-structure-action='collapsed']",
        );
        const toControl = rows[to]?.querySelector<HTMLElement>(
          ".material-file__structure-control, .material-file__context-space",
        );
        if (
          fromControl === null ||
          fromControl === undefined ||
          toControl === null ||
          toControl === undefined
        ) {
          throw new Error("guide endpoint control is missing");
        }
        const guideRect = guide.getBoundingClientRect();
        const fromRect = fromControl.getBoundingClientRect();
        const toRect = toControl.getBoundingClientRect();
        const guideStyle = getComputedStyle(guide);
        const endpointStyle = getComputedStyle(guide, "::after");
        let compressedWidth: number | null = null;
        if (kind === "branch-tail") {
          guide.style.setProperty("--material-file-max-indent", "0px");
          compressedWidth = guide.getBoundingClientRect().width;
          guide.style.removeProperty("--material-file-max-indent");
        }
        return {
          bottom: guideRect.bottom,
          branchId: guide.getAttribute("data-guide-branch"),
          compressedWidth,
          endpointContent: endpointStyle.content,
          fromCenter: fromRect.left + fromRect.width / 2,
          fromMiddle: fromRect.top + fromRect.height / 2,
          guideAxis: kind === "branch-tail"
            ? guideRect.left + Number.parseFloat(guideStyle.borderLeftWidth) / 2
            : guideRect.left + guideRect.width / 2,
          iconSize: fromControl.querySelector("svg") === null
            ? 0
            : Number.parseFloat(getComputedStyle(fromControl.querySelector("svg")!).width),
          fromClearance: 8,
          horizontalEnd: guideRect.right,
          kind,
          sourceId: rows[from]?.dataset.nodeId,
          tailEnd: guide.getAttribute("data-guide-tail-end"),
          targetSlotCenter: toRect.left + toRect.width / 2,
          toClearance: toControl.matches(".material-file__structure-control") ? 8 : 6,
          toMiddle: toRect.top + toRect.height / 2,
          top: guideRect.top,
          width: guideRect.width,
        };
      });
    });
    for (const guide of guideAlignment) {
      expect(Math.abs(guide.guideAxis - guide.fromCenter)).toBeLessThanOrEqual(0.25);
      expect(guide.top - guide.fromMiddle).toBeCloseTo(guide.fromClearance, 0);
      expect(guide.endpointContent).toBe("none");
      expect(guide.iconSize === 0 || Math.abs(guide.iconSize - 11) <= .5).toBe(true);
      if (guide.kind === "branch-tail") {
        expect(guide.tailEnd).toBe("true");
        expect(guide.branchId).toBe(guide.sourceId);
        expect(guide.bottom).toBeCloseTo(guide.toMiddle, 0);
        expect(guide.width).toBeGreaterThan(0);
        expect(guide.width).toBeLessThanOrEqual(14.1);
        expect(guide.targetSlotCenter - guide.horizontalEnd).toBeGreaterThanOrEqual(1.5);
        expect(guide.compressedWidth).toBeLessThanOrEqual(1.1);
      } else {
        expect(guide.toMiddle - guide.bottom).toBeCloseTo(guide.toClearance, 0);
      }
    }
    const rootTitle = (await contextTitle.innerText()).trim();
    expect(rootTitle).toBe("被允许想象的其他生活");
    await expect(rows.locator(".material-file__title").filter({ hasText: /^被允许想象的其他生活$/u }))
      .toHaveCount(1);
    // Each leaf group in this fixture is locally terminal (all siblings are
    // leaves), so another deeper group cannot manufacture terminal points.
    await expect(sidebar.locator(".material-file__terminal-marker")).toHaveCount(0);
    const rowPaths = await rows.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-markdown-path")),
    );
    expect(rowPaths.every((path) => /^matter\/(?:00\d-[^/]+\/){1,}index\.md$/u.test(path ?? "")))
      .toBe(true);

    // Every material depth remains visible in the index. In particular, the
    // default title's subtitles must step right rather than visually sharing
    // their parent's level.
    const steps = await rows.evaluateAll((elements) =>
      elements.map((element) => ({
        depth: Number(getComputedStyle(element).getPropertyValue("--material-file-depth")),
        x: Math.round(
          element.querySelector(".material-file__title")!.getBoundingClientRect().x,
        ),
      })),
    );
    const axisByDepth = new Map(steps.map(({ depth, x }) => [depth, x]));
    expect([...axisByDepth.keys()].sort()).toEqual([0, 1, 2]);
    expect(steps.every(({ depth, x }) => axisByDepth.get(depth) === x)).toBe(true);
    expect(axisByDepth.get(1)!).toBeGreaterThan(axisByDepth.get(0)!);
    expect(axisByDepth.get(2)!).toBeGreaterThan(axisByDepth.get(1)!);

    // Disclosure is directory-only: it compacts the index without changing
    // the canvas or the working-context boundary.
    const disclosureBranch = rows.nth(1);
    const disclosure = disclosureBranch.locator(".material-file__structure-control");
    const disclosureTitle = (await disclosureBranch.locator(".material-file__title").innerText()).trim();
    await expect(disclosure).toHaveAttribute("data-structure-action", "expanded");
    await expect(disclosure).toHaveAttribute(
      "aria-label",
      fixtureUiCopy.materialFiles.collapseBranch(disclosureTitle),
    );
    await disclosure.click();
    await expect(disclosure).toHaveAttribute("data-structure-action", "collapsed");
    await expect(rows).toHaveCount(8);
    await expect(page.locator("[data-thought-id]")).toHaveCount(10);
    await disclosure.click();
    await expect(disclosure).toHaveAttribute("data-structure-action", "expanded");
    await expect(rows).toHaveCount(10);

    // The document title is metadata, not a selectable thought. Its control
    // opens the title editor without creating a material selection.
    await contextTitle.click();
    await expect(sidebar.getByRole("textbox", { name: fixtureUiCopy.materialFiles.canvasTitle })).toBeVisible();
    await expect(page.locator("[data-node-action-lens]")).toHaveCount(0);

    // One control owns both a compact index and the temporary model boundary:
    // holding a branch aside closes its descendants in this drawer but keeps the
    // same material faintly positioned on the canvas.
    const branch = rows.nth(1);
    const descendantId = await rows.nth(2).getAttribute("data-node-id");
    if (descendantId === null) throw new Error("fixture descendant is missing");
    await branch.hover();
    await expect(branch.locator(".material-file__context-control--set-aside")).toHaveCSS("opacity", "0.68");
    await branch.locator(".material-file__context-control--set-aside").click();
    await expect(branch.locator(".material-file__context-control")).toHaveAttribute("data-context-action", "restore");
    await expect(branch.locator(".material-file__structure-control")).toHaveAttribute("data-structure-action", "restore");
    await expect(branch.locator(".material-file__restore-plus")).toHaveCSS("width", "11px");
    await expect(branch.locator(".material-file__restore-plus")).toHaveCSS("opacity", "1");
    await expect(branch.locator(".material-file__disclosure-chevron")).toHaveCSS("opacity", "0");
    await expect(branch.locator(".material-file__restore-plus path")).toHaveCSS("stroke-width", "1px");
    const branchTitle = await branch.locator(".material-file__title").innerText();
    await expect(branch.locator(".material-file__context-control")).toHaveAttribute(
      "aria-label",
      fixtureUiCopy.materialFiles.includeInWorkingContext(branchTitle),
    );
    await expect(rows).toHaveCount(8);
    await expect(contextTitle).toHaveText(rootTitle);
    await expect(page.locator("[data-thought-id]")).toHaveCount(10);
    await expect(page.locator(`[data-thought-id="${descendantId}"]`)).toHaveAttribute("data-context-excluded", "true");
    await expect(branch.locator(".material-file__title")).not.toHaveCSS("color", "rgb(22, 29, 39)");

    // The branch has one recovery handle. Restoring also reopens the index;
    // held-aside text is never selected merely because it remains visible.
    await branch.locator(".material-file__context-control").click();
    await expect(branch.locator(".material-file__structure-control")).toHaveAttribute("data-structure-action", "expanded");
    await expect(branch.locator(".material-file__restore-plus")).toHaveCSS("opacity", "0");
    await expect(branch.locator(".material-file__disclosure-chevron")).toHaveCSS("opacity", "1");
    await expect(branch.locator(".material-file__context-control--set-aside")).toHaveAttribute("data-context-action", "set-aside");
    await expect(rows).toHaveCount(10);

    // Search still finds held text. Selecting that result is an explicit
    // recovery act: it returns the necessary lineage without narrowing full view.
    await branch.hover();
    await branch.locator(".material-file__context-control--set-aside").click();
    await expect(rows).toHaveCount(8);
    await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.searchThoughts }).click();
    const heldSearch = sidebar.getByRole("searchbox", { name: fixtureUiCopy.materialFiles.filterMaterialFiles });
    await heldSearch.fill(searchText.slice(0, 5));
    const heldResult = rows.first();
    await expect(heldResult).toHaveAttribute("data-context-excluded", "true");
    const heldResultNodeId = await heldResult.getAttribute("data-node-id");
    if (heldResultNodeId === null) throw new Error("held search result is missing");
    const heldTitle = await heldResult.locator(".material-file__title").innerText();
    await expect(heldResult.locator(".material-file__open")).toHaveAttribute(
      "aria-label",
      fixtureUiCopy.materialFiles.restoreAndView(heldTitle),
    );
    await heldResult.locator(".material-file__open").click();
    await expect(heldResult).not.toHaveAttribute("data-context-excluded", "true");
    await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.closeSearch }).click();
    await expect(rows).toHaveCount(10);

    if (viewport.name === "narrow") await setSidebarOpen(false);
    // The result just chosen from the drawer is the passage guaranteed to be
    // returned to the reading centre. A different descendant can legitimately
    // remain outside a compact viewport after its ancestor is addressed.
    if (viewport.name === "narrow") await expectThoughtAtVisualCentre(page, heldResultNodeId);
    // The selected passage's three-mark lens can rest over a narrow passage's
    // centre, so the selection click is delivered to the passage itself.
    await page.locator(`[data-thought-id="${heldResultNodeId}"] [data-thought-text-id]`)
      .evaluate((button: HTMLButtonElement) => button.click());
    if (viewport.name === "narrow") await setSidebarOpen(true);
    await expect(rows).toHaveCount(10);

    await page.reload();
    await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
    if (viewport.name === "narrow") await setSidebarOpen(true);
    await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");
    await expect(sidebar).toHaveAttribute("data-mode", "browse");
    await expect(contextRow).toHaveAttribute("data-node-id", rootId);
    await expect(rows).toHaveCount(10);
    await expect(page.locator("[data-thought-id]")).toHaveCount(10);

    // Search is flat across the whole tree, and a result carries its position
    // as a path rather than as an indent.
    const controls = sidebar.locator(".material-files__controls");
    const searchTrigger = sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.searchThoughts });
    const selectTrigger = sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.select, exact: true });
    const archiveTrigger = sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.archive, exact: true });
    await page.evaluate(() => document.fonts.ready);
    const relativeX = async (locator: Locator): Promise<number> => locator.evaluate((element) => {
      const controls = element.closest<HTMLElement>(".material-files__controls");
      if (controls === null) throw new Error("material controls are missing");
      return element.getBoundingClientRect().x - controls.getBoundingClientRect().x;
    });
    const controlAxesBeforeSearch = {
      archive: await relativeX(archiveTrigger),
      search: await relativeX(searchTrigger.locator("svg")),
      select: await relativeX(selectTrigger),
    };
    await searchTrigger.click();
    await expect(sidebar).toHaveAttribute("data-mode", "search");
    await expect(rows).toHaveCount(0);
    await expect(sidebar.locator(".material-files__empty")).toContainText(fixtureUiCopy.materialFiles.emptyTypeToFind);
    const search = sidebar.getByRole("searchbox", { name: fixtureUiCopy.materialFiles.filterMaterialFiles });
    await expect(search).toBeFocused();
    await expect(search).toHaveCSS("outline-width", "0px");
    await expect(controls.locator(".material-files__search")).toHaveCSS("box-shadow", "none");
    await expect(search).toHaveAttribute("placeholder", fixtureUiCopy.materialFiles.findThought);
    await expect(controls.locator(".material-files__search")).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
    const controlAxesDuringSearch = {
      archive: await relativeX(archiveTrigger),
      search: await relativeX(sidebar.locator(".material-files__search svg")),
      select: await relativeX(selectTrigger),
    };
    expect(controlAxesDuringSearch.search).toBeCloseTo(controlAxesBeforeSearch.search, 3);
    if (viewport.name === "laptop") {
      expect(controlAxesDuringSearch.select).toBeCloseTo(controlAxesBeforeSearch.select, 3);
      expect(controlAxesDuringSearch.archive).toBeCloseTo(controlAxesBeforeSearch.archive, 3);
    }
    const searchFit = await search.evaluate((element: HTMLInputElement) => {
      const style = getComputedStyle(element, "::placeholder");
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (context === null) return { available: element.clientWidth, required: Number.POSITIVE_INFINITY };
      context.font = style.font;
      const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
      return {
        available: element.clientWidth,
        required: context.measureText(element.placeholder).width
          + Math.max(0, Array.from(element.placeholder).length - 1) * letterSpacing,
      };
    });
    expect(searchFit.available).toBeGreaterThan(searchFit.required);
    await search.fill(searchText.slice(0, 5));
    await expect(rows).toHaveCount(1);
    await expect(controls.locator("[aria-live='polite']")).toHaveText(fixtureUiCopy.materialFiles.resultCount(1));
    await expect(rows.first().locator(".material-file__path")).toHaveCount(1);
    await search.dispatchEvent("keydown", { key: "Escape", isComposing: true });
    await expect(sidebar).toHaveAttribute("data-mode", "search");
    await search.press("Escape");
    await expect(sidebar).toHaveAttribute("data-mode", "browse");
    await expect(searchTrigger).toBeFocused();
    await expect(rows).toHaveCount(10);
    // The first Escape belongs to search. A second Escape closes only an
    // overlay drawer and returns keyboard authority to its external handle.
    await page.keyboard.press("Escape");
    if (viewport.name === "narrow") {
      await expect(sidebar).not.toHaveAttribute("data-open", "true");
      await expect(toggle).toBeFocused();
      await toggle.click();
      await expect(sidebar).toHaveAttribute("data-open", "true");
    } else {
      await expect(sidebar).toHaveAttribute("data-open", "true");
      await expect(toggle).toHaveCount(0);
    }

    // The index remains fully available for a new admitted thought.
    await rows.first().locator(".material-file__open").click();
    const before = await rows.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-node-id")),
    );
    const speakingParentId = before[0];
    if (speakingParentId === undefined || speakingParentId === null) throw new Error("the first row has no node id");
    // The passage's Under mark lives on the paper, which the narrow drawer covers.
    if (viewport.name === "narrow") await setSidebarOpen(false);
    const admittedId = await addChildUnder(page, speakingParentId);
    if (viewport.name === "narrow") await setSidebarOpen(true);
    await expect(rows).toHaveCount(11);
    await expect(page.locator("[data-thought-id]")).toHaveCount(11);
    await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");

    // Selection spans the branch under the level, not only the level itself.
    await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.select, exact: true }).click();
    await expect(sidebar).toHaveAttribute("data-mode", "select");
    const checks = sidebar.getByRole("checkbox");
    await expect(checks).toHaveCount(11);
    const selectedModeRow = sidebar.locator(`.material-file[data-node-id="${fixtureBranchId}"]`);
    await expect.poll(() => selectedModeRow.evaluate((row) => {
      const title = row.querySelector<HTMLElement>(".material-file__title");
      if (title === null) throw new Error("selected-mode title is missing");
      return title.getBoundingClientRect().x - row.getBoundingClientRect().x;
    })).toBeCloseTo(browseTitleInset, 0);
    await expect(selectedModeRow.locator(".material-file__check-mark")).toHaveCSS("width", "11px");
    await expect(selectedModeRow.locator(".material-file__check-mark")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    // Selection changes the operation, not the tree. Its complete subtree
    // reprojects the same structural rails onto checkboxes in the disclosure
    // slot, with control clearance at both ends.
    const selectionGuides = sidebar.locator(".material-files__tree-guide");
    await expect(selectionGuides).not.toHaveCount(0);
    const selectionGuideAlignment = await selectionGuides.evaluateAll((guides) => {
      const rows = Array.from(document.querySelectorAll<HTMLElement>(".material-files .material-file"));
      return guides.map((guide) => {
        const from = Number(guide.getAttribute("data-guide-from"));
        const to = Number(guide.getAttribute("data-guide-to"));
        const fromMark = rows[from]?.querySelector<HTMLElement>(".material-file__check-mark");
        const toMark = rows[to]?.querySelector<HTMLElement>(".material-file__check-mark");
        if (fromMark === null || fromMark === undefined || toMark === null || toMark === undefined) {
          throw new Error("selection guide checkbox endpoint is missing");
        }
        const guideRect = guide.getBoundingClientRect();
        const guideStyle = getComputedStyle(guide);
        const fromRect = fromMark.getBoundingClientRect();
        const toRect = toMark.getBoundingClientRect();
        const branchTail = guide.getAttribute("data-guide-kind") === "branch-tail";
        return {
          axis: branchTail
            ? guideRect.left + Number.parseFloat(guideStyle.borderLeftWidth) / 2
            : guideRect.left + guideRect.width / 2,
          bottom: guideRect.bottom,
          branchTail,
          fromCenterX: fromRect.left + fromRect.width / 2,
          fromClearance: guideRect.top - (fromRect.top + fromRect.height / 2),
          toCenterX: toRect.left + toRect.width / 2,
          toClearance: toRect.top + toRect.height / 2 - guideRect.bottom,
        };
      });
    });
    for (const guide of selectionGuideAlignment) {
      expect(Math.abs(guide.axis - guide.fromCenterX)).toBeLessThanOrEqual(.25);
      expect(guide.fromClearance).toBeCloseTo(8, 0);
      if (!guide.branchTail) {
        expect(Math.abs(guide.axis - guide.toCenterX)).toBeLessThanOrEqual(.25);
        expect(guide.toClearance).toBeCloseTo(8, 0);
      }
    }
    if (viewport.name === "narrow") {
      const coarseTargets = await sidebar.locator(
        "button:not(:disabled), label.material-file__check",
      ).evaluateAll((targets) => targets.map((target) => {
        const rect = target.getBoundingClientRect();
        return {
          name: target.getAttribute("aria-label") ?? target.textContent?.trim() ?? target.tagName,
          className: target.className,
          width: rect.width,
          height: rect.height,
        };
      }));
      for (const target of coarseTargets) {
        expect.soft(target.width, `${target.name} (${target.className}) width`)
          .toBeGreaterThanOrEqual(48);
        expect.soft(target.height, `${target.name} (${target.className}) height`)
          .toBeGreaterThanOrEqual(48);
      }
    }
    await checks.nth(0).check();
    // Undoing the newest thought must take its selection with it, rather than
    // leave a count that counts a thought that is gone.
    await sidebar.locator(`.material-file[data-node-id="${admittedId}"]`).getByRole("checkbox").check();
    // The admitted thought sits under the first passage, which is ticked already.
    await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(2));
    await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.copySelectedThoughts(2) }).click();
    await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.copied);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    // One passage inside the other: a nested Markdown list, not the literal join.
    expect(copied.startsWith(`- ${firstBranchText}\n  - `)).toBe(true);
    expect(copied.split("\n").filter((line) => /^ *- /u.test(line))).toHaveLength(2);
    await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(2));

    // The spoken child is two steps: its words, then their separately undoable repair.
    await clickTool(page.getByRole("button", { name: fixtureUiCopy.toolRail.undoLastChange }));
    await clickTool(page.getByRole("button", { name: fixtureUiCopy.toolRail.undoLastChange }));
    await expect(page.locator("[data-thought-id]")).toHaveCount(10);
    await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(1));
    expect(rootTitle.length).toBeGreaterThan(0);
    expect(browserErrors).toEqual([]);
  });
}

test("the flat virtual DOM follows tree keyboard semantics", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const sidebar = page.locator("aside.material-files");
  const items = sidebar.getByRole("treeitem");
  await expect(items).toHaveCount(10);
  await items.first().focus();
  await expect(items.first()).toBeFocused();
  await expect(items.first()).toHaveCSS("outline-width", "2px");
  await expect(items.first().locator(".material-file__structure-control")).toHaveAttribute("tabindex", "-1");
  await expect(items.first().locator(".material-file__open")).toHaveAttribute("tabindex", "-1");
  await page.keyboard.press("Tab");
  await expect(items.first().locator(".material-file__context-control--set-aside")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(items.first()).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(items.nth(1)).toBeFocused();
  await expect(items.nth(1)).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(items.nth(1)).toHaveAttribute("aria-expanded", "false");
  await expect(items).toHaveCount(8);
  await page.keyboard.press("ArrowRight");
  await expect(items.nth(1)).toHaveAttribute("aria-expanded", "true");
  await expect(items).toHaveCount(10);
  await page.keyboard.press("ArrowRight");
  await expect(items.nth(2)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(items.first()).toBeFocused();

  const searchTrigger = sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.searchThoughts });
  await searchTrigger.click();
  const search = sidebar.getByRole("searchbox", { name: fixtureUiCopy.materialFiles.filterMaterialFiles });
  await search.fill("时间");
  const result = sidebar.getByRole("listitem").first();
  await expect(result).toBeVisible();
  await search.press("ArrowDown");
  await expect(result).toBeFocused();
  await expect(result.locator(".material-file__open")).toHaveAttribute("tabindex", "-1");
});

test("a mixed sibling group renders one directed arrow-to-terminal guide", async ({ page }) => {
  // Two children are spoken through the Under mark.
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const sidebar = page.locator("aside.material-files");
  const rows = sidebar.locator(".material-file");
  // The index is a secondary lazy surface; wait for its own complete small
  // projection instead of treating canvas geometry as an index-ready signal.
  await expect(rows).toHaveCount(10);
  const initialIds = await rows.evaluateAll((elements) =>
    elements.map((element) => element.dataset.nodeId ?? ""),
  );
  const parentId = initialIds[1];
  const firstLeafId = initialIds[2];
  const secondLeafId = initialIds[3];
  if (parentId === undefined || firstLeafId === undefined || secondLeafId === undefined) {
    throw new Error("mixed sibling fixture is incomplete");
  }

  await sidebar.locator(`[data-node-id="${firstLeafId}"] .material-file__open`).click();
  const nestedLeafId = await addChildUnder(page, firstLeafId);
  await expect(rows).toHaveCount(11);
  const afterNestedInsert = await rows.evaluateAll((elements) =>
    elements.map((element) => element.dataset.nodeId ?? ""),
  );
  if (!afterNestedInsert.includes(nestedLeafId)) throw new Error("nested leaf was not admitted");

  await sidebar.locator(`[data-node-id="${parentId}"] .material-file__open`).click();
  await addChildUnder(page, parentId);
  await expect(rows).toHaveCount(12);
  const finalIds = await rows.evaluateAll((elements) =>
    elements.map((element) => element.dataset.nodeId ?? ""),
  );
  const directLeafId = finalIds.find((id) =>
    !afterNestedInsert.includes(id),
  );
  if (directLeafId === undefined) throw new Error("direct terminal leaf was not admitted");

  const branchRow = sidebar.locator(`[data-node-id="${firstLeafId}"]`);
  const firstTerminal = sidebar.locator(`[data-node-id="${secondLeafId}"]`);
  const secondTerminal = sidebar.locator(`[data-node-id="${directLeafId}"]`);
  const nestedTerminalLevel = sidebar.locator(`[data-node-id="${nestedLeafId}"]`);
  await expect(branchRow.locator(
    ".material-file__structure-control[data-structure-action='expanded']",
  )).toHaveCount(1);
  await expect(firstTerminal.locator(".material-file__terminal-marker")).toHaveCount(1);
  await expect(secondTerminal.locator(".material-file__terminal-marker")).toHaveCount(1);
  await expect(nestedTerminalLevel.locator(".material-file__terminal-marker")).toHaveCount(0);

  const branchIndex = Number(await branchRow.getAttribute("data-projection-index"));
  const firstTerminalIndex = Number(await firstTerminal.getAttribute("data-projection-index"));
  const secondTerminalIndex = Number(await secondTerminal.getAttribute("data-projection-index"));
  const guide = sidebar.locator(`[data-guide-parent="${parentId}"]`);
  await expect(guide).toHaveCount(1);
  await expect(guide).toHaveAttribute("data-guide-from", String(branchIndex));
  await expect(guide).toHaveAttribute("data-guide-to", String(firstTerminalIndex));
  await expect(sidebar.locator(`[data-guide-from="${firstTerminalIndex}"]`)).toHaveCount(0);
  await expect(sidebar.locator(`[data-guide-from="${secondTerminalIndex}"]`)).toHaveCount(0);

  // Collapsing removes the only interior child row. The local leaf points stay
  // truthful, but the now-adjacent controls must not retain a short connector.
  await branchRow.locator(".material-file__structure-control").click();
  await expect(branchRow).not.toHaveAttribute("data-expanded", "true");
  await expect(sidebar.locator(`[data-guide-parent="${parentId}"]`)).toHaveCount(0);
  await expect(firstTerminal.locator(".material-file__terminal-marker")).toHaveCount(1);
  await expect(secondTerminal.locator(".material-file__terminal-marker")).toHaveCount(1);
  await branchRow.locator(".material-file__structure-control").click();
  await expect(branchRow).toHaveAttribute("data-expanded", "true");
  await expect(sidebar.locator(`[data-guide-parent="${parentId}"]`)).toHaveCount(1);
});

test("deleted local selection and disclosure do not return with Undo", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const sidebar = page.locator("aside.material-files");
  const rows = sidebar.locator(".material-file");
  const branch = rows.nth(1);
  const branchId = await branch.getAttribute("data-node-id");
  if (branchId === null) throw new Error("transient disclosure branch is missing");
  await branch.locator(".material-file__structure-control").click();
  await expect(rows).toHaveCount(8);
  // Select through the index row this receipt already owns. The paper is a
  // non-scrolling clip boundary, so a browser must not scroll hidden canvas
  // material under the fixed tool rail merely to satisfy a synthetic click.
  await branch.locator(".material-file__open").click();
  await page.keyboard.press("Delete");
  await expect(page.locator(`[data-thought-id="${branchId}"]`)).toHaveCount(0);
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.undoLastChange, exact: true }).click();
  await expect(page.locator(`[data-thought-id="${branchId}"]`)).toHaveCount(1);
  await expect(sidebar.locator(`[data-node-id="${branchId}"]`)).toHaveAttribute("data-expanded", "true");
  await expect(rows).toHaveCount(10);

  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.select, exact: true }).click();
  const leaf = rows.last();
  const leafId = await leaf.getAttribute("data-node-id");
  if (leafId === null) throw new Error("transient selection leaf is missing");
  await leaf.getByRole("checkbox").check();
  // The leaf and the ancestors ticking it pulled in as context.
  const ticked = await sidebar.locator(".material-file__check input:checked").count();
  expect(ticked).toBeGreaterThanOrEqual(1);
  await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(ticked));
  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.done, exact: true }).click();
  await leaf.locator(".material-file__open").click();
  await page.keyboard.press("Delete");
  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.select, exact: true }).click();
  await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(0));
  await page.getByRole("button", { name: fixtureUiCopy.toolRail.undoLastChange, exact: true }).click();
  await expect(page.locator(`[data-thought-id="${leafId}"]`)).toHaveCount(1);
  await expect(sidebar).toContainText(fixtureUiCopy.materialFiles.selectedCount(0));
  await expect(sidebar.locator(`[data-node-id="${leafId}"]`).getByRole("checkbox")).not.toBeChecked();
});

test("a busy overlay index keeps Escape rather than passing it to the paper beneath", async ({ page }) => {
  // Holds an archive read open until the test releases it.
  await page.addInitScript(() => {
    const runtime = window as Window & { __releaseArchiveRead?: () => void };
    const read = Blob.prototype.arrayBuffer;
    Blob.prototype.arrayBuffer = function (this: Blob) {
      return new Promise<void>((resolve) => {
        runtime.__releaseArchiveRead = resolve;
      }).then(() => read.call(this));
    };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  const sidebar = page.locator("aside.material-files");
  await page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFiles, exact: true }).click();
  await expect(sidebar).toHaveAttribute("data-open", "true");
  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.archive, exact: true }).click();
  const archive = sidebar.getByRole("region", { name: fixtureUiCopy.materialFiles.archivePanel });
  await archive.getByLabel(fixtureUiCopy.materialFiles.archiveChooseMaterialArchive).setInputFiles({
    name: "held.zip",
    mimeType: "application/zip",
    buffer: Buffer.from("This is not a ZIP archive."),
  });
  await expect.poll(() => page.evaluate(() =>
    typeof (window as Window & { __releaseArchiveRead?: () => void }).__releaseArchiveRead)).toBe("function");
  // Observes, after the one Escape owner, whether any layer claimed the key.
  await page.evaluate(() => {
    const runtime = window as Window & { __escapeClaims?: boolean[] };
    runtime.__escapeClaims = [];
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") runtime.__escapeClaims?.push(event.defaultPrevented);
    });
  });
  const claims = () => page.evaluate(() =>
    (window as Window & { __escapeClaims?: boolean[] }).__escapeClaims ?? []);

  // While its archive work runs the drawer stays open, and it still owns the
  // key: Escape must not fall through to anything beneath it.
  await page.keyboard.press("Escape");
  await expect(sidebar).toHaveAttribute("data-open", "true");
  expect(await claims()).toEqual([true]);

  await page.evaluate(() =>
    (window as Window & { __releaseArchiveRead?: () => void }).__releaseArchiveRead?.());
  await expect(archive).toContainText(fixtureUiCopy.materialFiles.archiveErrorInvalid);
  await page.keyboard.press("Escape");
  await expect(sidebar).not.toHaveAttribute("data-open", "true");
  expect(await claims()).toEqual([true, true]);
});

test("storage exhaustion stays discoverable with the narrow material drawer closed", async ({ page }) => {
  await page.addInitScript(() => {
    const originalPut = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args: Parameters<IDBObjectStore["put"]>) {
      if (this.name === "snapshots") throw new DOMException("storage full", "QuotaExceededError");
      return originalPut.apply(this, args);
    };
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const toggle = page.getByRole("button", { name: fixtureUiCopy.materialFiles.showMaterialFilesSavingNeedsAttention });
  await expect(toggle).toHaveAttribute("data-persistence-error", "true");
  // One static dot on the closed toggle; no badge count, no pulse.
  await expect(toggle).toHaveAttribute("data-durability", "risk");
  await expect(toggle.locator(".material-files-toggle__dot")).toHaveCount(1);
  await expect(page.locator("[data-durability-announcer]")).toHaveText(fixtureUiCopy.materialFiles.durabilityNotSaved);
  await toggle.click();

  const sidebar = page.locator("aside.material-files");
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "error");
  // The identity line tells the truth instead of claiming the material is
  // kept; it stays one quiet line whose only action is opening Archive.
  const identity = sidebar.locator(".material-files__profile");
  await expect(identity).toContainText("采石者");
  const line = identity.getByRole("button", { name: fixtureUiCopy.materialFiles.durabilityNotSaved });
  await expect(identity.getByRole("button")).toHaveCount(1);
  await line.click();

  const archive = sidebar.getByRole("region", { name: fixtureUiCopy.materialFiles.archivePanel });
  await expect(archive).toContainText(fixtureUiCopy.materialFiles.archiveNoteStorageFull);
  await expect(archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveExportCopy })).toBeEnabled();
  await expect(archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveRetrySaving })).toBeEnabled();
});

test("a docked index at desk width shows refused storage on its identity line and Archive", async ({ page }) => {
  await page.addInitScript(() => {
    const originalPut = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args: Parameters<IDBObjectStore["put"]>) {
      if (this.name === "snapshots") throw new DOMException("storage full", "QuotaExceededError");
      return originalPut.apply(this, args);
    };
  });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  // Docked, there is no toggle to carry the cue; the open index must.
  const sidebar = page.locator("aside.material-files");
  await expect(sidebar).toHaveAttribute("data-open", "true");
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "error");
  await expect(sidebar.locator(".material-files__profile-meta")).toHaveText(
    fixtureUiCopy.materialFiles.durabilityNotSaved,
  );
  await expect(sidebar.locator(".material-files__profile-meta")).toHaveAttribute("data-tone", "risk");
  await expect(sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.archive, exact: true }))
    .toHaveAttribute("data-attention", "risk");
  // The announcer lives outside the index, so a closed, inert index is still heard.
  const announcer = page.locator("[data-durability-announcer]");
  await expect(announcer).toHaveText(fixtureUiCopy.materialFiles.durabilityNotSaved);
  expect(await announcer.evaluate((node) => node.closest("aside, [inert], [aria-hidden=true]") === null)).toBe(true);

  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.durabilityNotSaved }).click();
  const archive = sidebar.getByRole("region", { name: fixtureUiCopy.materialFiles.archivePanel });
  await expect(archive).toContainText(fixtureUiCopy.materialFiles.archiveNoteStorageFull);
  await expect(archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveRetrySaving })).toBeEnabled();
});

test("corrupt local material is exported before an explicit atomic repair", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  const sidebar = page.locator("aside.material-files");
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");

  await page.evaluate(async () => {
    const database = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open("ptoq-matter");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    try {
      const transaction = database.transaction("snapshots", "readwrite");
      const store = transaction.objectStore("snapshots");
      const rows = await new Promise<unknown[]>((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const row = rows[0] as { bundle: unknown } | undefined;
      if (row === undefined) throw new Error("stored material is missing");
      row.bundle = { files: {} };
      store.put(row);
      await new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      database.close();
    }
  });

  await page.reload();
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "error");
  await sidebar.getByRole("button", { name: fixtureUiCopy.materialFiles.archive, exact: true }).click();
  const archive = sidebar.getByRole("region", { name: fixtureUiCopy.materialFiles.archivePanel });
  await expect(archive).toContainText(fixtureUiCopy.materialFiles.archiveNoteCorrupt);
  await expect(archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveRepairLocalStorage })).toHaveCount(0);

  const downloadReceipt = page.waitForEvent("download");
  await archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveExportCopy }).click();
  const download = await downloadReceipt;
  expect(download.suggestedFilename()).toMatch(/\.matter-recovery\.json$/u);
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "error");
  await expect(archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveRepairLocalStorage })).toBeEnabled();

  await archive.getByRole("button", { name: fixtureUiCopy.materialFiles.archiveRepairLocalStorage }).click();
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");
  await page.reload();
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await expect(sidebar).toHaveAttribute("data-persistence-phase", "saved");
});

test("a held-aside index branch is omitted from Ask Matter", async ({ page }) => {
  const requests: Array<{ lineage: Array<{ nodeId: string }>; thoughtCount: number }> = [];
  await page.route("**/api/inquiry", async (route) => {
    const request = route.request().postDataJSON() as {
      protocolVersion: string;
      requestId: string;
      context: { treeId: string; revision: number; scope: "selection" | "tree"; lineage: Array<{ nodeId: string; text: string }>; thoughtCount: number; clipped: boolean };
    };
    requests.push({ lineage: request.context.lineage, thoughtCount: request.context.thoughtCount });
    await route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        protocolVersion: request.protocolVersion,
        basis: {
          requestId: request.requestId,
          treeId: request.context.treeId,
          revision: request.context.revision,
          scope: request.context.scope,
        },
        status: "answered",
        text: "剩余材料仍可回答。",
        receipt: {
          scope: request.context.scope,
          lineageNodes: request.context.lineage.length,
          contextCodePoints: request.context.lineage.reduce((total, node) => total + Array.from(node.text).length, 0),
          clipped: request.context.clipped,
          thoughtCount: request.context.thoughtCount,
        },
      }),
    });
  });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const rows = page.locator("aside.material-files .material-file");
  const heldDescendantId = await rows.nth(2).getAttribute("data-node-id");
  if (heldDescendantId === null) throw new Error("fixture descendant is missing");
  await rows.nth(1).hover();
  await rows.nth(1).locator(".material-file__context-control--set-aside").click();
  await expect(page.locator(`[data-thought-id="${heldDescendantId}"]`)).toHaveAttribute("data-context-excluded", "true");

  await page.getByRole("button", { name: "询问 Matter", exact: true }).click();
  const inquiry = page.getByRole("dialog", { name: "询问 Matter" });
  const field = inquiry.getByRole("textbox", { name: "问一句关于这份材料的话" });
  await field.fill("还剩下什么？");
  await field.press("Enter");
  await expect.poll(() => requests.length).toBe(1);
  expect(requests[0]?.lineage.map(({ nodeId }) => nodeId)).not.toContain(heldDescendantId);
  expect(requests[0]?.thoughtCount).toBe(7);
});

test("Undo does not revive a held-aside decision after its branch was deleted", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/matter");
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const rows = page.locator("aside.material-files .material-file");
  const parentId = await rows.nth(1).getAttribute("data-node-id");
  const heldChildId = await rows.nth(2).getAttribute("data-node-id");
  if (parentId === null || heldChildId === null) throw new Error("fixture branch is missing");

  const heldChildRow = rows.nth(2);
  await heldChildRow.hover();
  await heldChildRow.locator(".material-file__context-control--set-aside").click();
  await expect(page.locator(`[data-thought-id="${heldChildId}"]`)).toHaveAttribute("data-context-excluded", "true");

  await rows.nth(1).locator(".material-file__open").click();
  await page.keyboard.press("Delete");
  await expect(page.locator(`[data-thought-id="${parentId}"]`)).toHaveCount(0);
  await expect(page.locator(`[data-thought-id="${heldChildId}"]`)).toHaveCount(0);

  await page.getByRole("button", { name: fixtureUiCopy.toolRail.undoLastChange, exact: true }).click();
  await expect(page.locator(`[data-thought-id="${parentId}"]`)).toHaveCount(1);
  await expect(page.locator(`[data-thought-id="${heldChildId}"]`)).toHaveCount(1);
  await expect(page.locator(`[data-thought-id="${heldChildId}"]`)).not.toHaveAttribute("data-context-excluded", "true");
});

async function expectThoughtAtVisualCentre(page: Page, nodeId: string): Promise<void> {
  await expect.poll(async () => page.locator(
    `[data-layout-node-id="${nodeId}"] .spatial-thought__text`,
  ).evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const viewport = window.visualViewport;
    const centreX = (viewport?.offsetLeft ?? 0) + (viewport?.width ?? window.innerWidth) / 2;
    const centreY = (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight) / 2;
    return Math.max(
      Math.abs(rect.left + rect.width / 2 - centreX),
      Math.abs(rect.top + rect.height / 2 - centreY),
    );
  })).toBeLessThanOrEqual(1);
}
