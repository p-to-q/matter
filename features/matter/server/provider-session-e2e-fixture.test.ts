import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  PROVIDER_SESSION_E2E_API_KEY,
  PROVIDER_SESSION_E2E_ENDPOINT,
  PROVIDER_SESSION_E2E_FIXTURE_ENV,
  PROVIDER_SESSION_E2E_KEY_ENV,
  PROVIDER_SESSION_E2E_MODEL,
} from "../config/provider-session-e2e";
import { providerSessionE2eFetch } from "./provider-session-e2e-fixture";

const BASE_ENVIRONMENT = Object.freeze({
  NODE_ENV: "development",
  MATTER_E2E_RUNNER: "playwright",
  [PROVIDER_SESSION_E2E_FIXTURE_ENV]: "true",
  MATTER_E2E_PROVIDER_SESSION_KEY: PROVIDER_SESSION_E2E_API_KEY,
  MATTER_PROVIDER_SESSION_KEYS: "e2e:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
});

describe("provider-session E2E fixture", () => {
  beforeEach(() => vi.unstubAllGlobals());

  it("is absent unless explicitly enabled", () => {
    expect(providerSessionE2eFetch({})).toBeUndefined();
  });

  it.each([
    ["production", { ...BASE_ENVIRONMENT, NODE_ENV: "production" }],
    ["non-Playwright", { ...BASE_ENVIRONMENT, MATTER_E2E_RUNNER: "" }],
  ])("fails closed in a %s runtime", (_name, environment) => {
    expect(() => providerSessionE2eFetch(environment)).toThrow(/limited to the Playwright development server/u);
  });

  it("answers only the fixed synthetic host and bearer", async () => {
    const send = providerSessionE2eFetch(BASE_ENVIRONMENT);
    expect(send).toBeTypeOf("function");
    const response = await send!(PROVIDER_SESSION_E2E_ENDPOINT.replace("/chat/completions", "/models"), {
      method: "GET",
      headers: { authorization: `Bearer ${PROVIDER_SESSION_E2E_API_KEY}` },
    });
    expect(await response.json()).toEqual({
      object: "list",
      data: [{ id: PROVIDER_SESSION_E2E_MODEL, object: "model" }],
    });
    await expect(send!("https://unexpected.example/v1/models", {
      method: "GET",
      headers: { authorization: `Bearer ${PROVIDER_SESSION_E2E_API_KEY}` },
    })).rejects.toThrow(/unexpected request/u);
    await expect(send!(PROVIDER_SESSION_E2E_ENDPOINT.replace("/chat/completions", "/models"), {
      method: "GET",
      headers: { authorization: "Bearer wrong-key" },
    })).rejects.toThrow(/unexpected request/u);
  });

  it("requires the test-only key and sealing ring without revealing their values", () => {
    expect(() => providerSessionE2eFetch({
      ...BASE_ENVIRONMENT,
      [PROVIDER_SESSION_E2E_KEY_ENV]: undefined,
    })).toThrow(/requires its synthetic key/u);
    expect(() => providerSessionE2eFetch({
      ...BASE_ENVIRONMENT,
      MATTER_PROVIDER_SESSION_KEYS: undefined,
    })).toThrow(/requires a sealing ring/u);
  });
});
