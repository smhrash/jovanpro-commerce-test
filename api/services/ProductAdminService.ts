import { APIResponse } from "@playwright/test";
import {ApiClient } from "../clients/ApiClient";
import type { Product } from "../models/Products";

export class ProductAdminService {
  private readonly productsEndpoint = "/api/admin/products";

  constructor(private readonly apiClient: ApiClient) {}
  
  async createProduct(productData: Omit<Product, "id">, accessToken?: string): Promise<APIResponse> {
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
    return this.apiClient.post(this.productsEndpoint, productData, headers);
  }

  async updateProduct(productId: string, productData: any): Promise<APIResponse> {
    const url = `${this.productsEndpoint}/${productId}`;
    return this.apiClient.put(url, productData);
  }

  async deleteProduct(productId: string, accessToken?: string): Promise<APIResponse> {
    const url = `${this.productsEndpoint}/${productId}`;
    const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
    return this.apiClient.delete(url, headers)
  }
}




