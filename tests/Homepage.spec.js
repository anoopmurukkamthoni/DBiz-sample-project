// Import Playwright's test and assertion utilities
import { test, expect } from '@playwright/test';
const { allure } = require('allure-playwright');
const { attachArtifacts } = require('../utils/artifacts');

// Import Page Object classes
//import { LoginPage } from '../pages/login'
import { HomePage } from '../pages/homePage';

// Define the test case

test.only('Goto homepage and Verify PDP', async ({ page }, testInfo) => {
    // Instantiate Page Objects
    const homePage = new HomePage(page);
    allure.label('feature', 'Valid user login')
    // Import test data
    //const loginData = require('../utils/loginData');
    const homePageData = require('../utils/homePageData');
  
    // Use test data for user credentials and URL
    //const user = loginData.validUsers.regular;
    const url = homePageData.urls;
  
    // Step 1: Navigate to home page
    await homePage.gotoUrl(url.home);
    await expect(page).toHaveURL(url.home); // Assert correct URL
    console.log('Home page has been opened');
    await homePage.VerifyPDP('wallet');
    console.log('empty cart is displayed');
    await attachArtifacts(page, testInfo);
    //await homePage.AddProductToCart();
});

