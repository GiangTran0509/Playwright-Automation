const { test } = require("@playwright/test");

test("Browser Context Playwright test", async ({ browser }) => {
  //step1 - open browser
  //step2 - enter u/p
  //step3 - click
  // there's no guarantee that the test will run in order in JavaScript --> that is called asynchronous.
  // You should tell await after every step to tell that it needs to wait for the previous step is done
  // And you also need to mark this function with async --> async and await come together

  //chrome - plugins/cookies
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
});

test("Page Playwright test", async ({ page }) => {
  await page.goto("http:/google.com");
});
