import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index.js";
import { fetchWithTransientRetry } from "./transient-fetch.js";

const URL = "https://generativelanguage.googleapis.com/v1beta/interactions";

test("retries each transient provider status once", async () => {
  for (const status of [500, 502, 503, 504]) {
    let calls = 0;
    const delays = [];
    const response = await fetchWithTransientRetry(
      async () => {
        calls += 1;
        return calls === 1
          ? new Response("temporary", { status })
          : new Response("recovered", { status: 200 });
      },
      URL,
      { method: "POST" },
      async milliseconds => delays.push(milliseconds)
    );

    assert.equal(response.status, 200, "status " + status + " should recover");
    assert.equal(calls, 2, "status " + status + " should trigger exactly one retry");
    assert.deepEqual(delays, [500], "status " + status + " should wait once before retry");
  }
});

test("does not retry quota, client, or authentication errors", async () => {
  for (const status of [400, 401, 403, 429]) {
    let calls = 0;
    const delays = [];
    const response = await fetchWithTransientRetry(
      async () => {
        calls += 1;
        return new Response("not retryable", { status });
      },
      URL,
      { method: "POST" },
      async milliseconds => delays.push(milliseconds)
    );

    assert.equal(response.status, status);
    assert.equal(calls, 1, "status " + status + " must not be retried");
    assert.deepEqual(delays, []);
  }
});

test("returns the second transient response when the provider remains unavailable", async () => {
  let calls = 0;
  const response = await fetchWithTransientRetry(
    async () => {
      calls += 1;
      return new Response("still unavailable", { status: 503 });
    },
    URL,
    { method: "POST" },
    async () => {}
  );

  assert.equal(response.status, 503);
  assert.equal(calls, 2);
});

test("retries a network failure once and returns the recovered response", async () => {
  let calls = 0;
  const delays = [];
  const response = await fetchWithTransientRetry(
    async () => {
      calls += 1;
      if (calls === 1) throw new TypeError("temporary network failure");
      return new Response("recovered", { status: 200 });
    },
    URL,
    { method: "POST" },
    async milliseconds => delays.push(milliseconds)
  );

  assert.equal(response.status, 200);
  assert.equal(calls, 2);
  assert.deepEqual(delays, [500]);
});

test("propagates a second network failure after only one retry", async () => {
  let calls = 0;
  const delays = [];
  await assert.rejects(
    fetchWithTransientRetry(
      async () => {
        calls += 1;
        throw new TypeError("network unavailable " + calls);
      },
      URL,
      { method: "POST" },
      async milliseconds => delays.push(milliseconds)
    ),
    /network unavailable 2/
  );
  assert.equal(calls, 2);
  assert.deepEqual(delays, [500]);
});

test("Worker retries 503, returns the recovered model output, and keeps the key server-side", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  const apiKey = "test-only-secret-key";
  globalThis.fetch = async (input, init) => {
    calls += 1;
    assert.equal(String(input), URL);
    assert.equal(new Headers(init.headers).get("x-goog-api-key"), apiKey);
    if (calls === 1) {
      return new Response(JSON.stringify({ error: { status: "UNAVAILABLE" } }), { status: 503 });
    }
    return new Response(JSON.stringify({
      status: "completed",
      steps: [{ type: "model_output", content: [{ text: "Recovered answer" }] }]
    }), { status: 200 });
  };

  try {
    const request = new Request("https://worker.example/api/chat", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "CF-Connecting-IP": "192.0.2.101"
      },
      body: JSON.stringify({ input: "Test retry" })
    });
    const response = await worker.fetch(request, { GEMINI_API_KEY: apiKey });
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.text, "Recovered answer");
    assert.equal(calls, 2);
    assert.equal(JSON.stringify(payload).includes(apiKey), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Worker does not retry quota errors", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({
      error: { status: "RESOURCE_EXHAUSTED", message: "Private provider detail" }
    }), { status: 429 });
  };

  try {
    const request = new Request("https://worker.example/api/chat", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "CF-Connecting-IP": "192.0.2.102"
      },
      body: JSON.stringify({ input: "Test quota handling" })
    });
    const response = await worker.fetch(request, { GEMINI_API_KEY: "test-only-secret-key" });
    const raw = await response.text();
    const payload = JSON.parse(raw);

    assert.equal(response.status, 429);
    assert.equal(payload.error.code, "rate_limited");
    assert.equal(calls, 1);
    assert.equal(raw.includes("Private provider detail"), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Worker maps a repeated transient provider error to provider_unavailable without leaking its message", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({
      error: { status: "UNAVAILABLE", message: "Private provider detail" }
    }), { status: 503 });
  };

  try {
    const request = new Request("https://worker.example/api/chat", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "CF-Connecting-IP": "192.0.2.103"
      },
      body: JSON.stringify({ input: "Test persistent failure" })
    });
    const response = await worker.fetch(request, { GEMINI_API_KEY: "test-only-secret-key" });
    const raw = await response.text();
    const payload = JSON.parse(raw);

    assert.equal(response.status, 503);
    assert.equal(payload.error.code, "provider_unavailable");
    assert.equal(payload.error.provider_status, 503);
    assert.equal(payload.error.provider_code, "UNAVAILABLE");
    assert.equal(calls, 2);
    assert.equal(raw.includes("Private provider detail"), false);
    assert.equal(raw.includes("test-only-secret-key"), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
