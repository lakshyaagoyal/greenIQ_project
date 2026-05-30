/* eslint-env jest */

import request from "supertest";
import app from "../app";

describe("API Smoke Tests", () => {
  it("GET / - should return API is up", async () => {
    const res = await request(app).get("/");

    expect(res.status).toBe(200);
    expect(res.body.message).toContain("API is Up and Running");
  });

  it("GET /nonexistent - should return 404", async () => {
    const res = await request(app).get("/nonexistent-route");

    expect(res.status).toBe(404);
  });

  it("should have rate limiting headers", async () => {
    const res = await request(app).get("/");

    expect(res.headers["ratelimit-limit"]).toBeDefined();
  });

  it("should have security headers (helmet)", async () => {
    const res = await request(app).get("/");

    expect(res.headers["x-frame-options"]).toBeDefined();
    expect(res.headers["x-content-type-options"]).toBeDefined();
  });

  it("POST /v1/auth/register - should reject incomplete registration", async () => {
    const res = await request(app)
      .post("/v1/auth/register")
      .send({ email: "incomplete@test.com" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(400);
  });
});
