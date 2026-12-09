import { APIResponse } from "@playwright/test";
import {ApiClient } from "../clients/ApiClient";

export class HealthService {
  private readonly healthEndpoint = "/api/health";

  constructor(private readonly apiClient: ApiClient) {}

  async checkHealth(): Promise<APIResponse> {
    return this.apiClient.get(this.healthEndpoint);
  }
} 


