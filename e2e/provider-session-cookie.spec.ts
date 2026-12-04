import { expect, test } from "@playwright/test";
import {
  PROVIDER_SESSION_E2E_API_KEY,
  PROVIDER_SESSION_E2E_ENDPOINT,
} from "../features/matter/config/provider-session-e2e";

// The ordinary Chromium matrix discovers every file in this directory. Keep
// this proof inert there; its explicit command supplies the closed upstream
// fixture and synthetic sealing ring, so a default run can never send a test
// key to the public-looking fixture host.
test.skip(
  process.env.MATTER_E2E_PROVIDER_SESSION_FIXTURE !== "true",
  "Provider-session Cookie proof requires its explicit local fixture.",
);

const PROVIDER_SESSION_COOKIE = "__Secure-matter-provider";
const PROVIDER_SESSION_GENERATION_COOKIE = "__Secure-matter-provider-generation";
const PROVIDER_SESSION_KEY = PROVIDER_SESSION_E2E_API_KEY;
const MATTER_BASE_PATH = process.env.MATTER_E2E_PROVIDER_SESSION_DOTTED_BASE_PATH === "true"
  ? "/matter.v2"
  : "/matter";
const PROVIDER_SESSION_PATH = `${MATTER_BASE_PATH}/api`;

test("saves a real HttpOnly lease, calls through it, and survives reload", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(MATTER_BASE_PATH);
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  await page.getByRole("button", { name: "Matter 设置", exact: true }).click();
  await page.getByRole("menuitem", { name: "模型 API", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "模型 API", exact: true });
  const endpoint = dialog.getByRole("textbox", { name: "API 地址" });
  const key = dialog.getByRole("textbox", { name: "API Key" });
  await endpoint.fill(PROVIDER_SESSION_E2E_ENDPOINT);
  await key.fill(PROVIDER_SESSION_KEY);

  await dialog.getByRole("button", { name: "测试", exact: true }).click();
  await expect(dialog).toContainText("连接可用。");
  expect((await page.context().cookies()).some(({ name }) => name === PROVIDER_SESSION_COOKIE)).toBe(false);

  await dialog.getByRole("button", { name: "保存", exact: true }).click();
  await expect(dialog).toContainText("已保存并可用。");
  await expect(endpoint).toHaveValue("https://matter-e2e-provider.com/v1");
  await expect(key).toHaveValue("");

  const cookies = await page.context().cookies();
  const lease = cookies.find(({ name }) => name === PROVIDER_SESSION_COOKIE);
  const generation = cookies.find(({ name }) => name === PROVIDER_SESSION_GENERATION_COOKIE);
  expect(lease).toMatchObject({
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    path: PROVIDER_SESSION_PATH,
  });
  expect(generation).toBeUndefined();
  expect(lease?.value).toMatch(/^v4\.e2e\./u);

  await page.goto(`${MATTER_BASE_PATH}/api/provider-session`);
  const savedStatus = await page.evaluate(() => JSON.parse(document.body.textContent ?? "null"));
  expect(savedStatus).toMatchObject({ available: true, credentialPresent: true, resetRequired: false });
  expect(await page.evaluate(() => document.cookie)).not.toContain(PROVIDER_SESSION_COOKIE);
  await page.goto(MATTER_BASE_PATH);
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");

  const savedTest = await page.evaluate(async ({ body, path }) => {
    const response = await fetch(path, {
      method: "POST",
      headers: { accept: "application/json", "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  }, {
    path: `${MATTER_BASE_PATH}/api/provider-session`,
    body: {
      protocolVersion: "4",
      action: "test",
      endpoint: "https://matter-e2e-provider.com/v1",
    },
  });
  expect(savedTest).toEqual({
    status: 200,
    body: {
      protocolVersion: "4",
      verified: true,
      endpoint: "https://matter-e2e-provider.com/v1",
    },
  });

  await page.reload();
  await expect(page.locator(".matter-canvas")).toHaveAttribute("data-layout-ready", "true");
  await page.getByRole("button", { name: "Matter 设置", exact: true }).click();
  await page.getByRole("menuitem", { name: "模型 API", exact: true }).click();
  const reopened = page.getByRole("dialog", { name: "模型 API", exact: true });
  await expect(reopened.getByRole("textbox", { name: "API 地址" })).toHaveValue(
    "https://matter-e2e-provider.com/v1",
  );
  await expect(reopened.getByRole("textbox", { name: "API Key" })).toHaveValue("");
  await expect(reopened).toContainText("已保存在此浏览器");

  await reopened.getByRole("button", { name: "移除", exact: true }).click();
  await reopened.getByRole("button", { name: "确认移除", exact: true }).click();
  await expect(reopened).toContainText("已移除保存的访问。");
  const afterRemove = await page.context().cookies();
  expect(afterRemove.find(({ name }) => name === PROVIDER_SESSION_COOKIE)).toBeUndefined();
  expect(afterRemove.find(({ name }) => name === PROVIDER_SESSION_GENERATION_COOKIE)).toMatchObject({
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    path: PROVIDER_SESSION_PATH,
  });
});
