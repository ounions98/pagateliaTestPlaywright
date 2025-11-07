import { type Page, expect } from "@playwright/test"
import * as PageLoadVerification from '../POM/PageLoadVerification'




export async function InvalidEmail(page: Page, WrongEmail: string, WrongConfirmEmail: string) {

    await page.getByRole('textbox', { name: 'Email', exact: true }).fill(WrongEmail)
    await page.getByRole('textbox', { name: 'Repetir email' }).fill(WrongConfirmEmail) 
    

    await page.locator('#Email-error').click();
    await expect(page.locator('#EmailCheck-error')).toBeVisible();

}

export async function UnmatchedEmails(page: Page, email: string, ConfirmEmail: string) {

    await page.getByRole('textbox', { name: 'Email', exact: true }).fill(email)
    await page.getByRole('textbox', { name: 'Repetir email' }).fill(ConfirmEmail)
    await page.keyboard.press('Enter')
    await expect(page.getByText('Las direcciones de email no')).toBeVisible()


}

export async function ValidEmail(page: Page, email: string, ConfirmEmail: string) {

    await page.getByRole('textbox', { name: 'Email', exact: true }).fill(email)
    await page.getByRole('textbox', { name: 'Repetir email' }).fill(ConfirmEmail)

}

