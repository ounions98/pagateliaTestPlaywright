import { type Page, expect } from '@playwright/test'

export async function fillPersonalDataParticular(page: Page, NIF: string, Passport: string) {
    await page.getByRole('radio', { name: 'Particular' }).check()

    const DocType = page.getByLabel('Tipo de documento')
    const options = await DocType.locator('option')
    expect(await options.count()).toBe(2)

    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).fill('1234')
    page.keyboard.press('Enter')
    await expect(page.getByText('Documento no válido')).toBeVisible()
    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).clear()
    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).fill(NIF)
    await expect(page.getByText('Documento no válido')).not.toBeVisible()
    await page.getByLabel('Tipo de documento').selectOption('1')
    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).fill(Passport)

}

export async function fillPersonalDataEmpresa(page: Page, NIF: string) {
    await page.getByRole('radio', { name: 'Empresa' }).check()

    const DocType = page.getByLabel('Tipo de documento')
    const options = await DocType.locator('option')
    expect(await options.count()).toBe(1)

    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).fill('Z14322378')
    page.keyboard.press('Enter')
    await expect(page.getByText('Documento no válido')).toBeVisible()
    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).clear()
    await page.getByRole('textbox', { name: 'NIF / Pasaporte' }).fill(NIF)
    await expect(page.getByText('Documento no válido')).not.toBeVisible()

}

export async function fillPersonalData(page: Page, FirstName: string, LastName: string, SecondName: string, Address: string,
    Country: string, Province: string, City: string, PostalCode: string, Landline: string, Mobile: string) {

    await page.getByRole('textbox', { name: 'Nombre Nombre' }).fill(FirstName)
    await page.getByRole('textbox', { name: 'Primer apellido' }).fill(LastName)
    //check when second lastname is empty
    await page.getByRole('textbox', { name: 'Segundo apellido' }).fill('')
    await expect(page.locator('#SecondLastName-error')).toBeVisible()
    //check when no second lastname is selected
    await page.getByRole('checkbox', { name: 'No tengo segundo apellido' }).check()
    await expect(page.getByRole('textbox', { name: 'Segundo apellido' })).toBeDisabled()

    await page.getByRole('textbox', { name: 'Dirección' }).fill(Address)
    await page.locator('#states').selectOption({ label: Province })
    await page.getByRole('textbox', { name: 'Ciudad' }).fill(City)
    await page.getByRole('textbox', { name: 'Código Postal' }).fill(PostalCode)
    await page.getByRole('textbox', { name: 'Teléfono fijo' }).fill(Landline)
    await page.getByRole('textbox', { name: 'Teléfono móvil' }).fill(Mobile)

}

export async function SubmitWrongPasswordStructure(page: Page, password: string) {

    await page.getByText('Contraseña', { exact: true }).fill(password)
    await page.getByText('Repetir contraseña').fill(password)
    await page.getByRole('button', { name: 'Continuar' }).click()
    await expect(page.locator('div').filter({ hasText: /^Confirmar datos fiscales$/ })).toBeVisible()
    await expect(page.locator('#confirmTaxAgencyDataDialog')).toBeVisible()
    await expect(page.locator('div').filter({ hasText: 'SíNo' }).nth(1)).toBeVisible()
    await expect(page.locator('#ui-id-1')).toContainText('Confirmar datos fiscales')
    await page.getByRole('button', { name: 'Sí' }).click()
    await expect(page.locator('.validation-summary-errors')).toBeVisible()

}

export async function SubmitCorrectPasswordStructure(page: Page, password: string) {

    await page.getByText('Contraseña', { exact: true }).fill(password)
    await page.getByText('Repetir contraseña').fill(password)
}

export async function AcceptTermsAndConditions(page: Page) {

    await page.getByRole('checkbox', { name: 'Declaro que he leído y acepto' }).check();
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: 'Sí' }).click()
    await expect(page.getByText('Confirmar email Te acabamos')).toBeVisible()
    await expect(page.locator('#wizardInformation')).toContainText('Confirmar email')
    await expect(page.getByRole('img', { name: 'Correo' })).toBeVisible()
    await expect(page.getByText('Confirmar email Te acabamos')).toBeVisible()
    await expect(page.locator('#wizardInformation')).toContainText('Confirmar email')
    await expect(page.getByRole('img', { name: 'Correo' })).toBeVisible()
}

export async function NotAcceptTermsAndConditions(page: Page) {
    await page.getByRole('button', { name: 'Continuar' }).click()
    await page.getByRole('button', { name: 'Sí' }).click()
    await expect(page.locator('.validation-summary-errors')).toBeVisible()
    await expect(page.locator('#jsEnabledContentDiv')).toContainText('Tienes que leer y aceptar las condiciones legales')
    await expect(page.locator('#jsEnabledContentDiv')).toContainText('Los datos introducidos no son válidos')
}