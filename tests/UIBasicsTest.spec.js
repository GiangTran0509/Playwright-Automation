const { test, expect } = require("@playwright/test");

test("TC01 - Browser Context Playwright test", async ({ browser }) => {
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
  console.log(await page.title());
  //css
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("Learning@830$3mK2");
  await page.locator("#signInBtn").click();
});
test("TC02 - Page Playwright test", async ({ page }) => {
  await page.goto("http:/google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("TC 03 - Login fails", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  //css
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("abc");
  await page.locator("#signInBtn").click();
  // wait until this locator show up page
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText(
    "Incorrect username/password.",
  );
});
test.only("TC04 - Login successfully", async ({ page }) => {
  const username = page.locator("#username");
  const password = page.locator("#password");
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username.fill("rahulshettyacademy");
  await password.fill("Learning@830$3mK2");
  await signIn.click();
  await expect(page).toHaveURL(
    "https://rahulshettyacademy.com/angularpractice/shop",
  );
  await expect(page).toHaveTitle("ProtoCommerce");

  // print the first element in the list
  // console.log(await page.locator(".card-body a").nth(0).textContent());
  // console.log(await page.locator(".card-body a").first().textContent());
  // console.log(await page.locator(".card-body a").nth(1).textContent());
  // console.log(await page.locator(".card-body a").last().textContent());

  // Return List of elements
  //  if comment out above command to get text content of the first or last element -> the list will return empty
  const allTiles = await cardTitles.allTextContents();
  console.log(allTiles);
});
