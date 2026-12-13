import { expect, test as setup } from "@playwright/test";

// Logs in once through the real UI and stores the session for the smoke
// suite. Credentials come from E2E_USER/E2E_PASSWORD (defaulting to the
// local dev login) and must match the server's APP_USER/APP_PASSWORD_HASH.
const authFile = "./e2e/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Iniciar sesión" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel("Usuario").fill(process.env.E2E_USER ?? "maria");
  await page
    .getByLabel("Contraseña")
    .fill(process.env.E2E_PASSWORD ?? "leia1234");
  await page.getByRole("button", { name: "Ingresar" }).click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/calendar$/);
  await page.context().storageState({ path: authFile });
});
