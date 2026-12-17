import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { app, greet } from "../src/app.js";

// unit tests - a single function
test("greet returns a greeting", () => {
  assert.equal(greet("Dana"), "Hello, Dana!");
});

test("greet trims spaces", () => {
  assert.equal(greet("  Avi "), "Hello, Avi!");
});

test("greet throws on empty name", () => {
  assert.throws(() => greet(""), /name is required/);
});

// API tests - start the server on a free port and send real HTTP requests
let server;
let baseUrl;

before(() => {
  server = app.listen(0);
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test("GET /health returns ok", async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
});

test("GET /api/greet without name returns 400", async () => {
  const res = await fetch(`${baseUrl}/api/greet`);
  assert.equal(res.status, 400);
});
