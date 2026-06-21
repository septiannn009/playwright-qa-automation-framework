import { test, expect } from '@playwright/test';
import { ApiClient } from '../api/client';
import { config } from '../config/env';
import * as postSchema from '../schemas/post.schema.json';
import { validate } from 'jsonschema';

test.describe('API Tests - JSONPlaceholder', () => {
  let apiClient: ApiClient;

  test.beforeEach(async ({ request }) => {
    apiClient = new ApiClient(request);
  });

  test('GET Request - Fetch Post', async () => {
    const response = await apiClient.get(`${config.API_BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    
    // JSON Schema Validation
    const validation = validate(body, postSchema);
    expect(validation.valid, validation.errors.toString()).toBe(true);
  });

  test('POST Request - Create Post', async () => {
    const postData = {
      title: 'foo',
      body: 'bar',
      userId: 1,
    };
    const response = await apiClient.post(`${config.API_BASE_URL}/posts`, postData);
    expect(response.status()).toBe(201);
    
    const body = await response.json();
    expect(body).toMatchObject(postData);
  });
});
