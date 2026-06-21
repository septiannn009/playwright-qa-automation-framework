import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo.page';
import { todoData } from '../test-data/todo.data';

test.describe('TodoMVC Application Tests', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.navigate();
  });

  test('TC001 Add Todo', async () => {
    const task = todoData.tasks[0];
    await todoPage.addTask(task);
    await expect(todoPage.getTaskItem(task)).toBeVisible();
  });

  test('TC002 Complete Todo', async () => {
    const task = todoData.tasks[0];
    await todoPage.addTask(task);
    await todoPage.completeTask(task);
    await expect(todoPage.getTaskItem(task)).toHaveClass(/completed/);
  });

  test('TC003 Multiple Todo', async () => {
    for (const task of todoData.tasks) {
      await todoPage.addTask(task);
    }
    await expect(todoPage.todoItems).toHaveCount(todoData.tasks.length);
  });

  test('TC004 Delete Todo', async () => {
    const task = todoData.tasks[0];
    await todoPage.addTask(task);
    await todoPage.deleteTask(task);
    await expect(todoPage.getTaskItem(task)).not.toBeVisible();
  });
});
