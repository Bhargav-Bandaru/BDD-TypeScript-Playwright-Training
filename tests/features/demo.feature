
Feature: Todo App Functionality

@smoke
Scenario: Add a new todo item
Given the user is on the Todo app page
When the user adds "Buy groceries" to the todo list
Then the todo list should show "Buy groceries"

@Regression
Scenario: Mark a todo item as completed
Given the user is on the Todo app page
When the user adds "Complete Playwright setup" to the todo list
And the user marks "Complete Playwright setup" as completed
Then "Complete Playwright setup" should be marked as completed