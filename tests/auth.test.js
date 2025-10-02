const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");

jest.setTimeout(20000);

describe("Auth API", () => {
  it("should register a new user", async () => {
    const userData = {
      name: "Radwa",
      email: `radwa${Date.now()}@example.com`,
      password: "123456",
    };

    const res = await request(app).post("/api/auth/register").send(userData);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body).toHaveProperty("user");
    expect(res.body.user.email).toBe(userData.email);
  });

  it("should not register user with existing email", async () => {
    const userData = {
      name: "Radwa",
      email: "radwa@example.com",
      password: "123456",
    };


    await request(app).post("/api/auth/register").send(userData);

   
    const res = await request(app).post("/api/auth/register").send(userData);

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("message");
    expect(res.body.message).toMatch(/already registered/i);
  });

  it("should fail if password is missing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Radwa",
        email: `newradwa${Date.now()}@example.com`,
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("errors");
  });

  it("should login with valid credentials", async () => {
    const userData = {
      name: "LoginTest",
      email: `login${Date.now()}@example.com`,
      password: "123456",
    };


    await request(app).post("/api/auth/register").send(userData);


    const res = await request(app).post("/api/auth/login").send({
      email: userData.email,
      password: userData.password,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    expect(typeof res.body.token).toBe("string");
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
