import { test, expect } from "../../fixtures/ApiFixtures";

test("Health Check endpoint reports the backend is up", async ({ healthService }) => {
    const response = await healthService.checkHealth();
    expect(response.status()).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      service: 'jovanpro-backend',
      status: 'UP'
    });

  });
