
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/loginPage.js';

console.log('LoginPage imported:', LoginPage);
import { HomePage } from '../pages/homePage.js';
import { AdminUsersPage } from '../pages/adminUsersPage.js';
import { captureScreenshot } from '../utils/screenshotUtility.js';
import loginData from '../data/loginData.json' with { type: 'json' };

export { loginData };

export const test = base.extend({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },

    loginData: async ({}, use) => {
        await use(loginData);
    },
    adminUsersPage: async ({ page }, use) => {
        const adminUsersPage = new AdminUsersPage(page);
        await use(adminUsersPage);
    }

});
test.afterEach(async ({ page }, testInfo) => { //run after each test

    if (testInfo.status !== testInfo.expectedStatus) {

        const screenshotPath = testInfo.outputPath('failure.png');

        await captureScreenshot(page, screenshotPath);

    }
});
export { expect };
