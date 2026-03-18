const { expect } = require("@playwright/test");

// HomePage class using Playwright's Page Object Model (POM) pattern
exports.HomePage = class HomePage {
    constructor(page) {
      this.page = page;
  
      // Define locators for Flipkart.
      this.clickLoginCloseButton = page.getByRole('button', { name: '✕' });
      this.clickSearchBar = page.getByRole('textbox', { name: 'Search for Products, Brands' });
      this.clickFirstsuggestion = page.getByRole('link', { name: 'mobiles 5g in Mobiles' });
      this.clickFirstProduct = page.getByRole('link', { name: 'Bestseller MOTOROLA g57 power' })
      this.clickAddToCartIcon = page.getByRole('button', { name: /add to cart/i });
      this.cartIcon = page.getByRole('link', { name: 'Cart 1 Cart' });
      this.verifyProductInCart = this.page.getByText('MOTOROLA g57 power 5G');

      //Define locators for Myntra
      this.SearchBar = page.getByRole('textbox', { name: 'Search for products, brands' });
      this.SelectSuggestion = page.getByText('Shirts For Men');
      this.selectProduct = page.locator('li.product-base a').first();
      this.selectVariant = page.locator('.colors-container a').first();
      this.ClickCartIcon = page.getByRole('link', { name: 'Bag', exact: true }).locator('span').first();
      this.VerifyEmptyCart = page.getByText('Hey, it feels so light!', { exact: true });
      this.deliveryOption = page.getByRole('heading', { name: 'Delivery Options' });
      this.addToCartButton = page.getByText('ADD TO BAG');
      this.cartIconMyntra = page.getByRole('link', { name: '1 Bag' }).locator('span').first();
      this.verifyProductInCartMyntra = page.getByRole('link', { name: 'Men Premium Slim Fit Striped' });
      
      
    }

    async selectFirstAvailableSize() {
  const sizes = this.page.locator(
    '.product-sizeButtonsContainer button:not([disabled])'
  );

  await sizes.first().scrollIntoViewIfNeeded();
  await sizes.first().click();
}

  
    /*
     * Navigate to the given URL and handle the "Yes" confirmation button
     * @param {string} url - The URL to navigate to
     */
    async gotoUrl(url) {
      await this.page.goto(url);
    }

    async VerifyPDP (productName) {
      await this.SearchBar.waitFor({ state: 'visible' });
      await this.SearchBar.fill(productName);
      await this.page.keyboard.press('Enter');
      await this.page.waitForTimeout(5000);
      //await this.SelectSuggestion.waitFor({ state: 'visible' });
      //await this.SelectSuggestion.click();
      //await this.page.waitForTimeout(5000);
      await this.selectProduct.waitFor({ state: 'visible' });
      await this.selectProduct.click();
      console.log('Product is searched and product details page is displayed');

      await this.ClickCartIcon.waitFor({ state: 'visible' });
      await this.ClickCartIcon.click();
      console.log('Cart page is displayed empty');
      await this.VerifyEmptyCart.waitFor({ state: 'visible' });
      console.log('Empty cart is verified');
      
      await this.page.goBack();
      /*await this.page.locator('.product-sizeButtonsContainer').waitFor();
      await this.selectFirstAvailableSize();
      await this.page.waitForTimeout(5000);*/
      //await this.addToCartButton.waitFor({ state: 'visible' });
      //await this.ClickCartIcon.waitFor({ state: 'visible' });
      //await this.ClickCartIcon.click();
      /*await this.addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.addToCartButton.scrollIntoViewIfNeeded();
      await this.addToCartButton.click();
      console.log('Product is added to cart');*/
    }

    /*async AddProduct(productName) { 

      await this.clickSearchBar.waitFor({ state: 'visible' });
      await this.clickSearchBar.fill(productName);
      await this.page.waitForTimeout(5000);
      await this.clickFirstsuggestion.waitFor({ state: 'visible' });
      await this.clickFirstsuggestion.click();
      await this.page.waitForTimeout(5000);
      await this.clickFirstProduct.waitFor({ state: 'visible' });
      await this.clickFirstProduct.click();
      console.log('Product is searched and product details page is displayed');

    }

    async AddProductToCart() {


      await this.clickAddToCartIcon.waitFor({ state: 'visible' });
      await this.clickAddToCartIcon.click();
      console.log('Product is added to cart');
      await this.cartIcon.waitFor({ state: 'visible' });
      await this.cartIcon.click();
      console.log('Cart page is displayed');
      await this.VerifyProductInCart.waitFor({ state: 'visible' });
      console.log('Product is verified in cart');
    }}*/
  
    /**
     * Wait for and click the "Login to your account" button
     */

  }
   