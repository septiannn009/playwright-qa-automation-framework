import dotenv from 'dotenv';

dotenv.config();

export const config = {
  BASE_URL: process.env.BASE_URL || 'https://demo.playwright.dev/todomvc',
  API_BASE_URL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
};
