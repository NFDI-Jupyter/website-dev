import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { name: "home", path: "/" },
  { name: "publications and events", path: "/publications-events" },
  { name: "imprint", path: "/imprint" },
  { name: "accessibility", path: "/accessibility" },
  { name: "learn", path: "/learn" },
];

for (const pageUnderTest of pages) {
  test(`${pageUnderTest.name} has no automatically detectable accessibility issues`, async ({
    page,
  }) => {
    await page.goto(`/#${pageUnderTest.path}`);
    await expect(page.locator("main")).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page }).analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
}
