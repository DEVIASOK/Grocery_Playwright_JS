
export class LoginPage {

    constructor(page) {
        this.page = page;

        // Login page locators
        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.rememberMe = page.locator('label[for="remember"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.title = page.locator('b', {
            hasText: '7rmart supermarket'
        });
    }

    // Enter username
    async enterUsername(userName) {
        await this.username.fill(userName);
    }

    // Enter password
    async enterPassword(password) {
        await this.password.fill(password);
    }

    // Click Remember Me
    async checkBox() {
        await this.rememberMe.click();
    }

    // Click Login
    async clickOnLoginBtn() {
        await this.loginButton.click();
    }

    // Verify login page title
    async verifyTitleIsShownInLoginPage() {
        return await this.title.innerText();
    }
}
console.log('LoginPage file loaded');//print statement to confirm that the LoginPage file has been loaded