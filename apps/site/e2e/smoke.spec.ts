import { expect, test } from "@playwright/test";

const resume = "/David_Pickler_Resume_Technical.pdf";

test("home leads with who I am and a Connect that mails me @smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hi, I'm David.");
  const bar = page.getByRole("navigation", { name: "Site" });
  await expect(bar.getByRole("link", { name: "Connect" })).toHaveAttribute(
    "href",
    "mailto:picklerdavid@gmail.com",
  );
  await expect(bar.getByRole("link", { name: "Resume" })).toHaveAttribute("href", resume);
});

test("the Regiment tile lands on its band, screens loaded @smoke", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Apps" })
    .getByRole("link", { name: "Regiment" })
    .click();
  await expect(page).toHaveURL(/#regiment$/);
  const band = page.locator("section#regiment");
  await expect(band).toBeInViewport();
  const shots = band.getByRole("img");
  await expect(shots).toHaveCount(3);
  for (const img of await shots.all())
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
});

test("the resume is served as a PDF @smoke", async ({ request }) => {
  const res = await request.get(resume);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
});

test("projects off the home page are 404s @smoke", async ({ page }) => {
  for (const path of ["/p/runway", "/p/snaphour", "/p/nope", "/views"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
  }
});

test("at 390px nothing scrolls sideways and every link is a 44px target @smoke", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
  for (const link of await page.getByRole("link").all()) {
    const box = await link.boundingBox();
    expect(box?.height ?? 0, (await link.textContent()) ?? "").toBeGreaterThanOrEqual(44);
  }
});
