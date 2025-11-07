import { type Page, expect } from "@playwright/test"


export async function PageLoadingVerification(page: Page) {

    //Verify the  header is visible
    const header = page.locator('header')
    await expect(page.getByRole('navigation')).toBeVisible()

    //Verify the logo is visible
    await expect(page.getByRole('link', { name: 'Pagatelia' })).toBeVisible()


    //Verify the form elements are visible
    await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Repetir email' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Contraseña', exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Repetir contraseña' })).toBeVisible()
    await expect(page.getByText('Contraseña', { exact: true })).toBeVisible()
    await expect(page.getByText('Repetir contraseña')).toBeVisible()
    await expect(page.locator('#jsEnabledContentDiv').getByText('Email', { exact: true })).toBeVisible()
    await expect(page.getByText('Repetir email')).toBeVisible()
    await expect(page.locator('label').filter({ hasText: 'Particular' })).toBeVisible()
    await expect(page.locator('#particularEmpresa label').filter({ hasText: 'Empresa' })).toBeVisible()
    await expect(page.locator('div').filter({ hasText: /^Tipo de documento$/ })).toBeVisible()
    const DocType = page.getByLabel('Tipo de documento')
    await expect(DocType).toBeVisible()
    await expect(DocType).toHaveRole('combobox')
    await expect(page.getByText('NIF / Pasaporte')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'NIF / Pasaporte' })).toBeVisible()
    await expect(page.locator('#jsEnabledContentDiv').getByText('Nombre', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Nombre Nombre' })).toBeVisible()
    await expect(page.getByText('Primer apellido')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Primer apellido' })).toBeVisible()
    await expect(page.getByText('Segundo apellido', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Segundo apellido' })).toBeVisible()
    await expect(page.getByRole('checkbox', { name: 'No tengo segundo apellido' })).toBeVisible()
    await expect(page.getByText('No tengo segundo apellido')).toBeVisible()
    await expect(page.getByText('Dirección', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Dirección' })).toBeVisible()
    await expect(page.getByText('País', { exact: true })).toBeVisible()
    await expect(page.getByLabel('País')).toBeVisible()
    await expect(page.getByText('Provincia')).toBeVisible()
    await expect(page.locator('#states')).toBeVisible()
    await expect(page.getByText('Ciudad', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Ciudad' })).toBeVisible()
    await expect(page.getByText('Código Postal')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Código Postal' })).toBeVisible()
    await expect(page.getByText('Teléfono fijo')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Teléfono fijo' })).toBeVisible()
    await expect(page.getByText('Teléfono móvil', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Teléfono móvil' })).toBeVisible()


}