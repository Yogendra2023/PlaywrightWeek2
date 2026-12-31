import { chromium, test, webkit } from "@playwright/test";

test('Launch RedBus in Edge and Flipkart in WebKit', async () => {

    // Launch Microsoft Edge browser
    const edgeBrowser = await chromium.launch({
            channel: 'msedge',
            headless: false,
            args: ['--disable-http2']
    });
    // Create Edge context
    //let edgeContext = await edgeBrowser.newContext()
    // Create Edge page
    const edgePage = await edgeBrowser.newPage();

    // Navigate to RedBus
    await edgePage.goto('https://www.redbus.in');

    await edgePage.waitForLoadState('domcontentloaded')
    await edgePage.waitForTimeout(3000)

    // Print RedBus title and URL
    console.log('RedBus Title:', await edgePage.title());
    console.log('RedBus URL:', edgePage.url());


    // Launch WebKit browser separately
    const webkitBrowser = await webkit.launch({
        headless: false
    });

    // Create webkit context
    //let webkitContext = await webkitBrowser.newContext()

    // Create WebKit page
    const webkitPage = await webkitBrowser.newPage();

    // Navigate to Flipkart
    await webkitPage.goto('https://www.flipkart.com');

    await webkitPage.waitForLoadState('domcontentloaded')
    await webkitPage.waitForTimeout(3000)

    // Print Flipkart title and URL
    console.log('Flipkart Title:', await webkitPage.title());
    console.log('Flipkart URL:', webkitPage.url());

    // Close both browsers
    await edgeBrowser.close();
    await webkitBrowser.close();

});