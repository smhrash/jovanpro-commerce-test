import { expect, test } from "../../fixtures/TestFixtures";
import { Env } from "../../utils/Env";


test.skip(Boolean(process.env.CI) && (!process.env.USERNAME || !process.env.PASSWORD),
  'Configure TEST_USERNAME and TEST_PASSWORD in GitHub Actions to run the login test.');

test('Signing in from the header changes the session from Guest to signed in', async ({ page, homepage, accountPage }) => {
  await page.goto(Env.BASE_URL);
  await expect(accountPage.session).toHaveText('Guest');
  await homepage.headerLoginButton.click();
  await accountPage.login(Env.USERNAME, Env.PASSWORD);
  await expect(accountPage.session).not.toHaveText('Guest');
});
