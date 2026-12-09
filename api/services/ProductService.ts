import { APIResponse } from "@playwright/test";
import {ApiClient } from "../clients/ApiClient";

export class ProductService {
  private readonly productsEndpoint = "/api/products";

  constructor(private readonly apiClient: ApiClient) {}

  async getProducts(): Promise<APIResponse> {
    return this.apiClient.get(this.productsEndpoint);
  } 

  async getProductById(productId: string): Promise<APIResponse> {
    const url = `${this.productsEndpoint}/${productId}`;
    return this.apiClient.get(url);
  }
  
  async createProduct(productData: any): Promise<APIResponse> {
    return this.apiClient.post(this.productsEndpoint, productData);
  }

  async updateProduct(productId: string, productData: any): Promise<APIResponse> {
    const url = `${this.productsEndpoint}/${productId}`;
    return this.apiClient.put(url, productData);
  }
}



