import { test as base } from '@playwright/test';
import { SauceDemoLibrary } from '../libraries/SauceDemoLibrary';

type SauceDemoFixtures = {
  sauceDemo: SauceDemoLibrary;
};

export const test = base.extend<SauceDemoFixtures>({
  sauceDemo: async ({ page }, use) => {
    const sauceDemo = new SauceDemoLibrary(page);
    await use(sauceDemo);
  },
});

export { expect } from '@playwright/test';