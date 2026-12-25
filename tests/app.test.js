const request = require("supertest");
const app = require("../src/index");

describe("API Tests", () => {

    test("Home API should return success", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("success");
    });

    test("Health API should return healthy", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
    });

});