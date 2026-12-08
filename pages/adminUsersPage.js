
export class AdminUsersPage {

    constructor(page) {
        this.page = page;

        // Admin Users page locators
      this.newAdminButton = page.locator('a.btn.btn-rounded.btn-danger', {
    hasText: 'New' });

        this.user = page.locator('input[name="username"]');
        this.passwd = page.locator('input[name="password"]');
        this.userType = page.locator('#user_type');
        this.saveButton = page.locator('button[name="Create"]'); 

        this.userCreatedSuccessfully = page.locator(
            "//div[contains(@class,'alert-success')]"
        );

        this.userAlreadyExist = page.locator(
            "//div[@class='alert alert-danger alert-dismissible']"
        );

        this.searchNewUserTop = page.locator(
            "//a[contains(text(),' Search')]"
        );

        this.existingUsername = page.locator('#un');
        this.existingUserType = page.locator('#ut');

        this.searchButton = page.locator(
            "//button[@name='Search']"
        );

        this.userInTable = page.locator(
            "//table/tbody/tr[1]/td[1]"
        );
    }

    // Click New Admin button
    async newAdminButtonClick() {
        await this.newAdminButton.click();
    }

    // Enter username
    async enterUsername(userName) {
        await this.user.fill(userName);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwd.fill(password);
    }

    // Select user type
    async userTypeDropDown() {
        await this.userType.selectOption({
            label: 'Staff'
        });
    }

    // Click Save button
    async saveButtonClick() {
        await this.saveButton.click();
    }

    // Verify user creation message
    async userCreatedMessage() {

        if (await this.userCreatedSuccessfully.isVisible()) {
            console.log(await this.userCreatedSuccessfully.innerText());
            return true;
        }

        if (await this.userAlreadyExist.isVisible()) {
            console.log(await this.userAlreadyExist.innerText());
            return false;
        }

        return false;
    }

    // Click Search New User
    async clickSearchNewUser() {
        await this.searchNewUserTop.click();
    }

    // Enter existing username
    async enterExistingUsername(userName) {
        await this.existingUsername.fill(userName);
    }

    // Select existing user type
    async enterExistingUserType() {
        await this.existingUserType.selectOption({
            label: 'Staff'
        });
    }

    // Click Search
    async clickSearch() {
        await this.searchButton.click();
    }

    // Get username from table
    async getUserName() {
        await this.userInTable.scrollIntoViewIfNeeded();
        return await this.userInTable.innerText();
    }
}
