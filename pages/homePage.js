
export class HomePage {

    constructor(page) {
        this.page = page;

        // Home page locators
        this.dashboard = page.getByRole('link', {
            name: 'Dashboard'
        });

        this.clickProfile = page.locator(
            "//a[@data-toggle='dropdown']"
        );

        this.clickLogOut = page.locator(
            "//a[contains(@href,'logout') and @class='dropdown-item']"
        );

        this.adminMoreInfoBtn = page.locator(
            "//a[contains(@href,'list-admin') and (@class='small-box-footer')]"
        );

        this.manageDeliveryBoyBtn = page.locator(
            "//a[contains(@href,'list-deliveryboy')]"
        );

        this.managePageMoreInfoBtn = page.locator(
            "//a[contains(@href,'list-page') and (@class='small-box-footer')]"
        );
    }

    // Verify user is in Home Page
    async verifyUserInHomePage() {
        return await this.dashboard.isVisible();
    }

    // Click Profile
    async clickOnProfileAdmin() {
        await this.clickProfile.click();
    }

    // Click Logout
    async clickOnLogOut() {
        await this.clickLogOut.click();
    }

    // Click Admin More Info
    async adminMoreInfo() {
        await this.adminMoreInfoBtn.click();
    }

    // Click Manage Delivery Boy More Info
    async manageDeliveryBoy_MoreInfo() {
        await this.manageDeliveryBoyBtn.click();
    }

    // Click Manage Page More Info
    async managePageMoreInfo() {
        await this.managePageMoreInfoBtn.click();
    }
}
