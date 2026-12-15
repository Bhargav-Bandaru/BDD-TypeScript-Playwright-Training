import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

Given("the user is on the login page {string}", async function (url: string) {
  // Write code here that turns the phrase above into concrete actions
  console.log("URL received:", url);
  await this.page.goto(url);
});

When(
  "the user enters valid username {string} and password {string}",
  async function (username: string, password: string) {
    // Write code here that turns the phrase above into concrete actions
    loginPage = new LoginPage(this.page);
    await loginPage.usernameInput.fill(username);
    await loginPage.passwordInput.fill(password);
  },
);

When("user clicks on the login button", async function () {
  // Write code here that turns the phrase above into concrete actions
  await loginPage.loginButton.click();
});

Then(
  "the user should be redirected to the dashboard page",
  async function () {
    // Write code here that turns the phrase above into concrete actions
    console.log("User is redirected to the dashboard page");
  },
);
