
import { test, expect, loginData } from '../fixtures/baseFixture.js';


// Test Case 1: Login with valid credentials
test('Verify User Login With Valid Credentials', async ({ loginPage, homePage, page }) => {

    await page.goto('');//('')

    console.log('Current URL:', page.url());
    console.log('Page title:', await page.title());
    await page.screenshot({ path: 'login-debug.png' });

    await loginPage.enterUsername(process.env.ADMIN_USERNAME);
    await loginPage.enterPassword(process.env.ADMIN_PASSWORD);
    await loginPage.clickOnLoginBtn();

    const value = await homePage.verifyUserInHomePage();

    expect(value).toBe(true);
});


// Test Case 2: Login with invalid credentials
test('Verify User Login With Invalid Credentials', async ({ loginPage, loginData, page }) => {

    await page.goto('');

    await loginPage.enterUsername(loginData.invalidCredentials.username);
    await loginPage.enterPassword(loginData.invalidCredentials.password);
    await loginPage.clickOnLoginBtn();

    const actual = await loginPage.verifyTitleIsShownInLoginPage();

    expect(actual).toBe('7rmart supermarket');
});


// Test Case 3: Login with invalid username
test('Verify User Login With Invalid Username', async ({ loginPage, loginData, page }) => {

    await page.goto('');

    await loginPage.enterUsername(loginData.invalidUsername.username);
    await loginPage.enterPassword(loginData.invalidUsername.password);
    await loginPage.clickOnLoginBtn();

    const actual = await loginPage.verifyTitleIsShownInLoginPage();

    expect(actual).toBe('7rmart supermarket');
});


// Test Case 4: Invalid password - separate test for each combination

for (const data of loginData.invalidPasswords) {

    test(`Verify Login With Invalid Password - ${data.password}`, async ({ loginPage, page }) => {

        await page.goto('');

        await loginPage.enterUsername(data.username);
        await loginPage.enterPassword(data.password);
        await loginPage.clickOnLoginBtn();

        const actual = await loginPage.verifyTitleIsShownInLoginPage();

        expect(actual).toBe('7rmart supermarket');
    });
}
