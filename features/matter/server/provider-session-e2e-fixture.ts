import { PROVIDER_SESSION_KEYS_ENV } from "./provider-session-crypto";
import {
  PROVIDER_SESSION_E2E_ENDPOINT,
  PROVIDER_SESSION_E2E_FIXTURE_ENV,
  PROVIDER_SESSION_E2E_KEY_ENV,
  PROVIDER_SESSION_E2E_MODEL,
} from "../config/provider-session-e2e";

/**
 * Supplies a closed, local-only upstream for the browser cookie proof. The
 * route selects this transport only when the E2E runner sets the explicit
 * fixture flag; production never discovers or silently selects it.
 */
export function providerSessionE2eFetch(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): typeof fetch | undefined {
  if (environment[PROVIDER_SESSION_E2E_FIXTURE_ENV] !== "true") return undefined;
  if (environment.NODE_ENV !== "development" || environment.MATTER_E2E_RUNNER !== "playwright") {
    throw new Error("The provider-session E2E fixture is limited to the Playwright development server.");
  }
  if (environment[PROVIDER_SESSION_KEYS_ENV] === undefined) {
    throw new Error("The provider-session E2E fixture requires a sealing ring.");
  }
  const expectedKey = environment[PROVIDER_SESSION_E2E_KEY_ENV];
  if (expectedKey === undefined || expectedKey.length === 0) {
    throw new Error("The provider-session E2E fixture requires its synthetic key.");
  }

  return async (input, init) => {
    const url = new URL(input.toString());
    const authorization = new Headers(init?.headers).get("authorization");
    if (
      url.origin !== new URL(PROVIDER_SESSION_E2E_ENDPOINT).origin ||
      authorization !== `Bearer ${expectedKey}`
    ) {
      throw new Error("The provider-session E2E fixture received an unexpected request.");
    }
    if (init?.method === "GET" && url.pathname === "/v1/models") {
      return Response.json({
        object: "list",
        data: [{ id: PROVIDER_SESSION_E2E_MODEL, object: "model" }],
      });
    }
    if (init?.method === "POST" && url.pathname === "/v1/chat/completions") {
      const body = JSON.parse(String(init.body)) as { model?: unknown; messages?: unknown };
      if (body.model !== PROVIDER_SESSION_E2E_MODEL) {
        throw new Error("The provider-session E2E fixture received an unknown model.");
      }
      const prompt = Array.isArray(body.messages) && body.messages.length > 0 &&
        typeof body.messages[0] === "object" && body.messages[0] !== null &&
        "content" in body.messages[0] && typeof body.messages[0].content === "string"
        ? body.messages[0].content
        : "";
      return Response.json({
        choices: [{
          finish_reason: "stop",
          message: { content: prompt.includes("MATTER_READY") ? "MATTER_READY" : "E2E_PROVIDER_READY" },
        }],
      });
    }
    throw new Error("The provider-session E2E fixture received an unexpected operation.");
  };
}
