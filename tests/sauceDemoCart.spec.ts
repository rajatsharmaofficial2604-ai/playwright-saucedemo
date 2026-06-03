import { test } from '../fixtures/sauceDemoFixture';

test.describe('SauceDemo Cart Flow', () => {
  test('should login, add items to cart, and validate cart items', async ({ sauceDemo }) => {
    const itemsToAdd = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ];

    await sauceDemo.login('standard_user', 'secret_sauce');

    for (const item of itemsToAdd) {
      await sauceDemo.addItemToCart(item);
    }

    await sauceDemo.validateItemsInCart(itemsToAdd);
  });
});