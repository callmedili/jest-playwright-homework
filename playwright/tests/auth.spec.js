const { test, expect } = require("@playwright/test");
const { email, password } = require("../user");

async function openEmailLogin(page) {
  await page.goto("https://netology.ru/?modal=sign_in");

  const cookieButton = page.getByRole("button", { name: "OK" });

  if (await cookieButton.isVisible()) {
    await cookieButton.click();
  }

  await page.getByText("Другие способы входа").click();
  await page.getByText("Войти по почте", { exact: true }).click();
}

test("Успешная авторизация", async ({ page }) => {
  await openEmailLogin(page);

  await page.getByPlaceholder("Email").fill(email);
  await page.getByPlaceholder("Пароль").fill(password);

  await page
    .getByRole("button", {
      name: "Войти",
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(/profile/, { timeout: 60000 });

  await expect(
    page.getByRole("heading", { name: "Здравствуйте, Дилноза" }),
  ).toBeVisible();
});

test("Неуспешная авторизация", async ({ page }) => {
  test.setTimeout(180000);

  await openEmailLogin(page);

  await page.getByPlaceholder("Email").fill("invalid@example.com");
  await page.getByPlaceholder("Пароль").fill("WrongPassword123!");

  await page
    .getByRole("button", {
      name: "Войти",
      exact: true,
    })
    .click();

  await expect(
    page.getByText("Вы ввели неправильно логин или пароль."),
  ).toBeVisible({ timeout: 120000 });

  await expect(page).not.toHaveURL(/profile/);
});
