import { APIRequestContext, APIResponse } from '@playwright/test';


export class ApiClient {

  constructor(private readonly request: APIRequestContext
  ) {}

  async get(url: string, headers = {}): Promise<APIResponse> {
    return this.request.get(url, { headers });
  }

  async post(url: string, data: any, headers = {}): Promise<APIResponse> {
    return this.request.post(url, { data, headers });
  }

  async put(url: string, data: any, headers = {}): Promise<APIResponse> {
    return this.request.put(url, { data, headers });
  }

  async delete(url: string, headers = {}): Promise<APIResponse> {
    return this.request.delete(url, { headers });
  }
}