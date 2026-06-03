import { expect, Page } from "@playwright/test";

export class SauceDemoLibrary {
    private readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async login(username: string = 'standard_user', password: string = 'secret_sauce'): Promise<void> {
        await this.page.goto('/');
        console.log(`Logging in as ${username}`);
        await this.page.locator('[data-test="username"]').fill(username);
        await this.page.locator('[data-test="password"]').fill(password);
        await this.page.locator('[data-test="login-button"]').click();
        await expect(this.page.locator('[data-test="title"]')).toHaveText('Products');
        console.log('Login successful');
    }

    async addItemToCart(itemName: string): Promise<void> {
        const itemId = `add-to-cart-${this.convertItemNameToIdFormat(itemName)}`;
        await this.page.locator(`#${itemId}`).click();
        await expect(this.page.locator('.shopping_cart_badge')).toBeVisible();
  }

  async validateItemsInCart(expectedItemNames: string[]): Promise<void> 
  {
        await this.page.locator('.shopping_cart_link').click();
        await expect(this.page).toHaveURL(/cart.html/);
        const cartItemNames = this.page.locator('.inventory_item_name');
        await expect(cartItemNames).toHaveCount(expectedItemNames.length);

        for (const itemName of expectedItemNames) {
        await expect(
            this.page.locator('.inventory_item_name').filter({ hasText: itemName })
        ).toBeVisible();
        }
  }

  private convertItemNameToIdFormat(itemName: string): string 
  {
        return itemName
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-');
   }
}