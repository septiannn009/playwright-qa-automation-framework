import { APIRequestContext, expect } from '@playwright/test';

/**
 * Reusable API Client to handle HTTP requests.
 */
export class ApiClient {
  private request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /**
   * Performs a GET request.
   * @param url - The endpoint URL.
   */
  async get(url: string) {
    return await this.request.get(url);
  }

  /**
   * Performs a POST request.
   * @param url - The endpoint URL.
   * @param data - The request body.
   */
  async post(url: string, data: any) {
    return await this.request.post(url, { data });
  }
}
