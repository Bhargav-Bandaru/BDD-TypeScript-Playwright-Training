 import { Given, Then, When } from "@cucumber/cucumber";
 import type { IWorld } from "@cucumber/cucumber";
 import { expect } from "@playwright/test";
 import type { Page } from "@playwright/test";

 interface CustomWorld extends IWorld {
   page: Page;
 }

 Given<CustomWorld>(
   "the user is on the Todo app page",
   async function (this: CustomWorld) {
     await this.page.goto("https://demo.playwright.dev/todomvc");
   },
 );

 When<CustomWorld>(
   "the user adds {string} to the todo list",
   async function (this: CustomWorld, todoText: string) {
     await this.page
       .getByPlaceholder("What needs to be done?")
       .fill(todoText);
     await this.page.keyboard.press("Enter");
   },
 );

 Then<CustomWorld>(
   "the todo list should show {string}",
   async function (this: CustomWorld, todoText: string) {
     await expect(this.page.getByText(todoText)).toBeVisible();
   },
 );

 When<CustomWorld>(
   "the user marks {string} as completed",
   async function (this: CustomWorld, todoText: string) {
     const todoItem = this.page.locator(".todo-list li").filter({
       hasText: todoText,
     });

     await todoItem.getByRole("checkbox").check();
   },
 );

 Then<CustomWorld>(
   "{string} should be marked as completed",
   async function (this: CustomWorld, todoText: string) {
     const todoItem = this.page.locator(".todo-list li").filter({
       hasText: todoText,
     });

     await expect(todoItem).toHaveClass(/completed/);
   },
 );