import test from "node:test";
import assert from "node:assert/strict";
import { getApiPublicHeaders, validApiOrigin } from "./api-origin.js";

const WORKER_ORIGIN = "https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev";
const GITHUB_PAGES_ORIGIN = "https://1ahmednyx-spec.github.io";

test("allows the Cloudflare Worker app origin and returns its CORS header", () => {
  assert.equal(validApiOrigin(WORKER_ORIGIN), true);
  assert.equal(getApiPublicHeaders(WORKER_ORIGIN)["access-control-allow-origin"], WORKER_ORIGIN);
});

test("continues to allow the existing GitHub Pages app origin", () => {
  assert.equal(validApiOrigin(GITHUB_PAGES_ORIGIN), true);
  assert.equal(getApiPublicHeaders(GITHUB_PAGES_ORIGIN)["access-control-allow-origin"], GITHUB_PAGES_ORIGIN);
});

test("allows local development origins", () => {
  for (const origin of ["http://localhost:8787", "http://127.0.0.1:8787"]) {
    assert.equal(validApiOrigin(origin), true);
    assert.equal(getApiPublicHeaders(origin)["access-control-allow-origin"], origin);
  }
});

test("rejects an untrusted browser origin", () => {
  assert.equal(validApiOrigin("https://example.invalid"), false);
  assert.equal(getApiPublicHeaders("https://example.invalid")["access-control-allow-origin"], undefined);
});

test("keeps non-browser requests without an Origin header valid", () => {
  assert.equal(validApiOrigin(""), true);
  assert.equal(getApiPublicHeaders("")["access-control-allow-origin"], undefined);
});
