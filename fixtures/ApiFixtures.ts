import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/clients/ApiClient';
import {HealthService} from '../api/services/HealthService';
import { ProductService } from '../api/services/ProductService';
import { Env } from '../utils/Env';
import { ProductAdminService } from '../api/services/ProductAdminService';

type ApiFixtures = {
  apiClient: ApiClient;
  healthService: HealthService;
  productService: ProductService;
  productAdminService: ProductAdminService;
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
  },
  productService: async ({ apiClient }, use) => {
    const productService = new ProductService(apiClient);
    await use(productService);
  },
  productAdminService: async ({ apiClient }, use) => {
    const productAdminService = new ProductAdminService(apiClient);
    await use(productAdminService);
  }

});

export { expect };    
