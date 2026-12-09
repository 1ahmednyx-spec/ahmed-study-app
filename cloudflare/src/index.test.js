import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const WORKER_URL = "https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev";
const APP_ORIGIN = "https://1ahmednyx-spec.github.io";

test("chat preflight allows the exact GitHub Pages origin", async () => {
  const request = new Request(`${WORKER_URL}/api/chat`, {
    method: "OPTIONS",
    headers: {
      Origin: APP_ORIGIN,
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "content-type"
    }
  });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), APP_ORIGIN);
  assert.match(response.headers.get("access-control-allow-methods") || "", /POST/);
  assert.match(response.headers.get("access-control-allow-headers") || "", /Content-Type/i);
});

test("chat rejects an untrusted browser origin during preflight", async () => {
  const request = new Request(`${WORKER_URL}/api/chat`, {
    method: "OPTIONS",
    headers: { Origin: "https://example.invalid" }
  });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});

test("chat accepts the GitHub Pages origin and returns CORS headers", async () => {
  const request = new Request(`${WORKER_URL}/api/chat`, {
    method: "POST",
    headers: {
      Origin: APP_ORIGIN,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ input: "test" })
  });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("access-control-allow-origin"), APP_ORIGIN);
  assert.deepEqual(await response.json(), { error: { code: "missing_server_secret" } });
});

test("chat rejects untrusted origins without exposing a CORS allow-origin header", async () => {
  const request = new Request(`${WORKER_URL}/api/chat`, {
    method: "POST",
    headers: {
      Origin: "https://example.invalid",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ input: "test" })
  });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});
