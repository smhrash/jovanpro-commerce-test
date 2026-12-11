import { randomUUID } from 'node:crypto';
import type { Product } from '../../api/models/Products';
import { test, expect } from '../../fixtures/ApiFixtures';
import { ProductAdminService } from '../../api/services/ProductAdminService';

function newProduct(): Omit<Product, 'id'> {
  return {
    name: `API Test Product ${randomUUID()}`,
    category: 'Electronics',
    description: 'Product created by the API authorization test',
    price: 19.99,
    imageUrl: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp',
    stockQuantity: 1,
    active: false,
  };
}

test('rejects an unauthenticated request with HTTP 403', async ({ productAdminService }) => {
  const response = await productAdminService.createProduct(newProduct());
  expect(response.status()).toBe(403);
});

test('rejects an authenticated non-admin with HTTP 403', async ({ productAdminService }) => {
  const token = process.env.NON_ADMIN_API_TOKEN;
  test.skip(!token, 'Set NON_ADMIN_API_TOKEN to a valid non-admin access token.');

  const response = await productAdminService.createProduct(newProduct(), token);
  expect(response.status()).toBe(403);
  });

test('allows an admin to create a product with HTTP 201', async ({ productAdminService }) => {
  const token = process.env.ADMIN_API_TOKEN;
  test.skip(!token, 'Set ADMIN_API_TOKEN to a valid admin access token.');

  const product = newProduct();
  const response = await productAdminService.createProduct(product, token);

  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({ id: expect.any(Number), ...product });
});

