import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";

const WORKER_ORIGIN = "https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev";
const GITHUB_PAGES_ORIGIN = "https://1ahmednyx-spec.github.io";

async function requestSubjects(origin) {
  const headers = origin ? { Origin: origin } : {};
  return worker.fetch(
    new Request(WORKER_ORIGIN + "/api/db/subjects", { method: "GET", headers }),
    {}
  );
}

test("allows the Cloudflare-hosted app origin and returns its CORS header", async () => {
  // No DATABASE_URL is provided, so 503 confirms the origin check passed
  // without attempting to connect to any real database.
  const response = await requestSubjects(WORKER_ORIGIN);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("access-control-allow-origin"), WORKER_ORIGIN);
});

test("continues to allow the existing GitHub Pages app origin", async () => {
  const response = await requestSubjects(GITHUB_PAGES_ORIGIN);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("access-control-allow-origin"), GITHUB_PAGES_ORIGIN);
});

test("rejects an untrusted browser origin", async () => {
  const response = await requestSubjects("https://example.invalid");
  assert.equal(response.status, 403);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
});

test("keeps non-browser requests working without an Origin header", async () => {
  const response = await requestSubjects("");
  assert.equal(response.status, 503);
});
