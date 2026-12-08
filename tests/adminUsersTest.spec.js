
import { test, expect } from '../fixtures/baseFixture.js';

import {
    generateRandomUsername,
    generateRandomPassword
} from '../utils/randomDataUtility.js';

// Generate random data
const newUserName = generateRandomUsername();
const newUserPassword = generateRandomPassword();

// Test Case 1: Create New Admin User
test.describe('Admin Users Module', () => {

    test.describe.configure({ mode: 'serial' });// This is to ensure that the tests run in sequence, as the second test depends on the first test's outcome.
    
test('Verify User Able To Create New Admin', async ({
    page,
    loginPage,
    homePage,
    adminUsersPage
}) => {

    // Login
    await page.goto('');

    await loginPage.enterUsername(process.env.ADMIN_USERNAME);
    await loginPage.enterPassword(process.env.ADMIN_PASSWORD);
    await loginPage.clickOnLoginBtn();

    // Navigate to Admin Users page
    await homePage.adminMoreInfo();
    //debug 
console.log('Current URL:', page.url());
console.log('Page title:', await page.title());
    // Create new admin user
    await adminUsersPage.newAdminButtonClick();
    await adminUsersPage.enterUsername(newUserName);
    await adminUsersPage.enterPassword(newUserPassword);
    await adminUsersPage.userTypeDropDown();
    await adminUsersPage.saveButtonClick();

    // Verify user creation
    const value = await adminUsersPage.userCreatedMessage();

    expect(value).toBe(true);
});

// Test Case 2: Search Newly Created Admin User
test('Verify User Able To Search New User', async ({
    page,
    loginPage,
    homePage,
    adminUsersPage
}) => {

    // Login
    await page.goto('');

    await loginPage.enterUsername(process.env.ADMIN_USERNAME);
    await loginPage.enterPassword(process.env.ADMIN_PASSWORD);
    await loginPage.clickOnLoginBtn();

    // Navigate to Admin Users page
    await homePage.adminMoreInfo();

    // Search for newly created user
    await adminUsersPage.clickSearchNewUser();
    await adminUsersPage.enterExistingUsername(newUserName);
    await adminUsersPage.enterExistingUserType();
    await adminUsersPage.clickSearch();

    // Verify username in search results
    const actual = await adminUsersPage.getUserName();

    expect(actual).toContain(newUserName);

    console.log(actual);
});


});