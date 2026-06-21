import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { config } from '../config/env';

/**
 * Page Object Model for TodoMVC application.
 */
export class TodoPage extends BasePage {
  readonly newTodoInput: Locator;
  readonly todoList: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {
    super(page);
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoList = page.locator('.todo-list');
    this.todoItems = this.todoList.locator('li');
  }

  /**
   * Navigates to the TodoMVC website.
   */
  async navigate() {
    await super.navigate(config.BASE_URL);
  }

  /**
   * Adds a new task to the list.
   * @param taskName - The name of the task to add.
   */
  async addTask(taskName: string) {
    await this.newTodoInput.fill(taskName);
    await this.newTodoInput.press('Enter');
  }

  /**
   * Completes a task by clicking its checkbox.
   * @param taskName - The name of the task to complete.
   */
  async completeTask(taskName: string) {
    await this.todoItems.filter({ hasText: taskName }).getByRole('checkbox').check();
  }

  /**
   * Deletes a task by clicking the remove button.
   * @param taskName - The name of the task to delete.
   */
  async deleteTask(taskName: string) {
    await this.todoItems.filter({ hasText: taskName }).hover();
    await this.todoItems.filter({ hasText: taskName }).getByRole('button', { name: 'Delete' }).click();
  }

  /**
   * Returns a locator for a specific task item.
   * @param taskName - The name of the task to locate.
   */
  getTaskItem(taskName: string): Locator {
    return this.todoItems.filter({ hasText: taskName });
  }
}
