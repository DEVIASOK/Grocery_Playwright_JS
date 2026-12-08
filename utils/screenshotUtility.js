
export async function captureScreenshot(page, screenshotPath) {

    await page.screenshot({
        path: screenshotPath,
        fullPage: true
    });

    console.log(`Failure screenshot saved: ${screenshotPath}`);
}
