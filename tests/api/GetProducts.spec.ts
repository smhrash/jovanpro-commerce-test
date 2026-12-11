import type { Product } from '../../api/models/Products';
import { test, expect } from '../../fixtures/ApiFixtures';

test('Get products returns HTTP 200 and a non-empty product list', async ({ productService }, testInfo) => {
  const listResponse = await productService.getProducts();
  expect(listResponse.status()).toBe(200);

  const products: Product[] = await listResponse.json();
  await testInfo.attach('Product list', {
    body: JSON.stringify(products, null, 2),
    contentType: 'application/json',
  });

  expect(Array.isArray(products), 'The catalog should be an array').toBe(true);
  expect(products.length, 'The catalog should contain at least one product').toBeGreaterThan(0);
});

test('Get product by ID returns HTTP 200 and the requested product', async ({ productService }) => {
  const productId = 1;
  const response = await productService.getProductById(String(productId));
  expect(response.status()).toBe(200);

  const product: Product = await response.json();
  expect(product.id).toBe(productId);
});

