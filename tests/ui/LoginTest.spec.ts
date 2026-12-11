import { expect, test } from "../../fixtures/TestFixtures";
import { Env } from "../../utils/Env";


test('Signing in from the header changes the session from Guest to signed in', async ({ page, homepage, accountPage }) => {
  await page.goto(Env.BASE_URL);
  await expect(accountPage.session).toHaveText('Guest');
  await homepage.headerLoginButton.click();
  await accountPage.login(Env.USERNAME, Env.PASSWORD);
  await expect(accountPage.session).not.toHaveText('Guest');
});
