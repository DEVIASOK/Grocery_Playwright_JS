
import { test, expect } from '../fixtures/baseFixture.js';

// Test Case: Verify User Logout Successfully
test('Verify User Logout Successfully', async ({ page, loginPage, homePage }) => {

    // Step 1: Open login page
    await page.goto('');

    // Step 2: Enter valid username
    await loginPage.enterUsername(process.env.ADMIN_USERNAME);

    // Step 3: Enter valid password
    await loginPage.enterPassword(process.env.ADMIN_PASSWORD);

    // Step 4: Click Login button
    await loginPage.clickOnLoginBtn();

    // Step 5: Click Profile dropdown
    await homePage.clickOnProfileAdmin();

    // Step 6: Click Logout
    await homePage.clickOnLogOut();

    // Step 7: Verify login page title
    const actual = await loginPage.verifyTitleIsShownInLoginPage();

    expect(actual).toBe('7rmart supermarket');
});
