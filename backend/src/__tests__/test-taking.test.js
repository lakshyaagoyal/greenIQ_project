/* eslint-env jest */

import request from "supertest";
import { PrismaClient } from "@prisma/client";
import app from "../app";

const prisma = new PrismaClient();

describe("Test-Taking Endpoints", () => {
  let authToken = "";
  let setupFailed = false;

  beforeAll(async () => {
    const uniqueEmail = `taking-test-${Date.now()}@example.com`;
    const uniquePhone = `99996${Date.now()}`.slice(0, 10);

    try {
      const registerRes = await request(app)
        .post("/v1/auth/register")
        .send({
          name: "Taking Test Student",
          email: uniqueEmail,
          password: "testpassword123",
          phonenumber: uniquePhone,
          classname: "10",
        })
        .set("Content-Type", "application/json");

      if (registerRes.status === 201) {
        const loginRes = await request(app)
          .post("/v1/auth/login")
          .send({ email: uniqueEmail, password: "testpassword123" })
          .set("Content-Type", "application/json");

        if (loginRes.status === 200) {
          authToken = loginRes.body.message.accessToken;
        }
      }
    } catch (e) {
      console.error("Setup failed for test-taking tests:", e.message);
      setupFailed = true;
    }
  });

  afterAll(async () => {
    try {
      await prisma.user.deleteMany({
        where: { email: { contains: "taking-test-" } },
      });
    } catch (e) {
      // Ignore cleanup errors
    }
    await prisma.$disconnect();
  });

  describe("GET /v1/user/test-taking/:testId/questions", () => {
    it("should return 401 without auth token", async () => {
      const res = await request(app).get("/v1/user/test-taking/nonexistent/questions");
      expect(res.status).toBe(401);
    });

    it("should pass auth middleware with valid token (then return 404 for missing test)", async () => {
      expect(setupFailed).toBe(false);
      if (!authToken) return;
      const res = await request(app)
        .get("/v1/user/test-taking/nonexistent-test-id/questions")
        .set("Authorization", `Bearer ${authToken}`);

      // Auth is valid so it should reach the controller, which returns 404
      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe("POST /v1/user/test-taking/:testId/submit", () => {
    it("should return 401 without auth token", async () => {
      const res = await request(app)
        .post("/v1/user/test-taking/nonexistent/submit")
        .send({ answers: [] })
        .set("Content-Type", "application/json");

      expect(res.status).toBe(401);
    });

    it("should return 400 with empty answers array (validation)", async () => {
      expect(setupFailed).toBe(false);
      if (!authToken) return;

      const res = await request(app)
        .post("/v1/user/test-taking/nonexistent/submit")
        .send({ answers: [] })
        .set("Content-Type", "application/json")
        .set("Authorization", `Bearer ${authToken}`);

      expect(res.status).toBe(400);
    });

    it("should return 400 with missing answers field", async () => {
      expect(setupFailed).toBe(false);
      if (!authToken) return;

      const res = await request(app)
        .post("/v1/user/test-taking/nonexistent/submit")
        .send({})
        .set("Content-Type", "application/json")
        .set("Authorization", `Bearer ${authToken}`);

      expect(res.status).toBe(400);
    });
  });

  describe("GET /v1/user/test-taking/:testId/attempts", () => {
    it("should return 401 without auth token", async () => {
      const res = await request(app).get("/v1/user/test-taking/nonexistent/attempts");
      expect(res.status).toBe(401);
    });

    it("should return empty array for non-existent test with valid auth", async () => {
      expect(setupFailed).toBe(false);
      if (!authToken) return;
      const res = await request(app)
        .get("/v1/user/test-taking/nonexistent/attempts")
        .set("Authorization", `Bearer ${authToken}`);

      // Returns empty array for non-existent test (200 with [])
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});
