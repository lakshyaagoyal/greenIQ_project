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

  it("POST /find-complexity - should require prompt", async () => {
    const res = await request(app)
      .post("/find-complexity")
      .send({})
      .set("Content-Type", "application/json");

    // Expect an error since no prompt was sent
    // The endpoint currently will throw an error
    expect(res.status).toBe(500);
  });
});
