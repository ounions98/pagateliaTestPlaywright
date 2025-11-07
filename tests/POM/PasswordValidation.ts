import { type Page } from "@playwright/test"

export async function InvalidPassword(page: Page, password: string, UnmatchedPassword: string) {

    await page.getByText('Contraseña', { exact: true }).fill(password)
    await page.getByText('Repetir contraseña').fill(UnmatchedPassword)

    page.keyboard.press('Enter')
    await page.getByText('Las contraseñas no coinciden').click()

}

export async function ValidPassword(page: Page, password: string) {

    await page.getByText('Contraseña', { exact: true }).fill(password)
    await page.getByText('Repetir contraseña').fill(password)

}



