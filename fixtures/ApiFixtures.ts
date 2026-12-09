import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/clients/ApiClient';
import {HealthService} from '../api/services/HealthService';
import { ProductService } from '../api/services/ProductService';
import { Env } from '../utils/Env';

type ApiFixtures = {
  apiClient: ApiClient;
  healthService: HealthService;
  productService: ProductService;
};

export const test = base.extend<ApiFixtures>({
  apiClient: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({
      baseURL: Env.API_URL
    });
    try {
      await use(new ApiClient(request));
    } finally {
      await request.dispose();
    }
  },
  healthService: async ({ apiClient }, use) => {
    const healthService = new HealthService(apiClient);
    await use(healthService);
  } ,
  productService: async ({ apiClient }, use) => {
    const productService = new ProductService(apiClient);
    await use(productService);
  }
});

export { expect };    
