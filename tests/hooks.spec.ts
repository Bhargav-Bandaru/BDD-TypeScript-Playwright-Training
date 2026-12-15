import {
  After,
  Before,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import type {
  ITestCaseHookParameter,
  IWorld,
} from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import type { Browser, BrowserContext, Page } from "@playwright/test";

interface CustomWorld extends IWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
}

setDefaultTimeout(60 * 1000);

Before<CustomWorld>(async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After<CustomWorld>(async function (
  this: CustomWorld,
  scenario: ITestCaseHookParameter,
) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");
  }

  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});