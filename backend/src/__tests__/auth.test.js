/* eslint-env jest */

import request from "supertest";
import { PrismaClient } from "@prisma/client";
import app from "../app";

const prisma = new PrismaClient();

// Note: These tests require a running database (PostgreSQL with Prisma).
// They are designed as integration tests that hit real endpoints.

describe("Auth Endpoints", () => {
  const testUser = {
    name: "Test User",
    email: `test-${Date.now()}@example.com`,
    password: "testpassword123",
    phonenumber: `99999${Date.now()}`.slice(0, 10),
    classname: "10",
  };

  let authToken = "";

  afterAll(async () => {
    // Clean up test data to keep tests idempotent
    try {
      await prisma.user.deleteMany({
        where: { email: { contains: "test-" } },
      });
    } catch (e) {
      // Ignore cleanup errors
    }
    await prisma.$disconnect();
  });

  it("POST /v1/auth/register - should register a new user", async () => {
    const res = await request(app)
      .post("/v1/auth/register")
      .send(testUser)
      .set("Content-Type", "application/json");

    expect(res.status).toBe(201);
    expect(res.body.message).toBe("User created successfully");
    expect(res.body.createduser).toBeDefined();
    expect(res.body.createduser.email).toBe(testUser.email);
  });

  it("POST /v1/auth/register - should reject duplicate email", async () => {
    const res = await request(app)
      .post("/v1/auth/register")
      .send(testUser)
      .set("Content-Type", "application/json");

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("User already exists");
  });

  it("POST /v1/auth/register - should require required fields", async () => {
    const res = await request(app)
      .post("/v1/auth/register")
      .send({ email: "incomplete@test.com" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(400);
  });

  it("POST /v1/auth/login - should login successfully", async () => {
    const res = await request(app)
      .post("/v1/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body.message.accessToken).toBeDefined();
    expect(res.body.message.user).toBeDefined();
    expect(res.body.message.user.email).toBe(testUser.email);

    authToken = res.body.message.accessToken;
  });

  it("POST /v1/auth/login - should reject invalid password", async () => {
    const res = await request(app)
      .post("/v1/auth/login")
      .send({
        email: testUser.email,
        password: "wrongpassword",
      })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(401);
  });

  it("GET /v1/user/user-details - should return user details with valid token", async () => {
    const res = await request(app)
      .get("/v1/user/user-details")
      .set("Authorization", `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe(200);
    expect(res.body.message.email).toBe(testUser.email);
  });

  it("GET /v1/user/user-details - should reject missing token", async () => {
    const res = await request(app)
      .get("/v1/user/user-details");

    expect(res.status).toBe(401);
  });

  it("POST /v1/auth/logout - should logout successfully", async () => {
    const res = await request(app)
      .post("/v1/auth/logout")
      .set("Authorization", `Bearer ${authToken}`);

    expect(res.status).toBe(200);
  });
});
