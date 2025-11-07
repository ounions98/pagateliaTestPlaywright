import { test } from '@playwright/test';

import * as PageLoadVerification from '../POM/PageLoadVerification'
import * as EmailValidation from '../POM/EmailValidation'
import * as PersonalData from '../POM/PersonalData'
import * as PasswordValidation from '../POM/PasswordValidation'

test('User Registration Tests', async ({ page }) => {


    await test.step('Verify Registration Page Load', async () => {
        await page.goto('https://development.pagatelia.com/alta')
        const ClosecookiesButton = page.getByRole('button', { name: 'Cerrar' })
        if (await ClosecookiesButton.isVisible()) {
            await ClosecookiesButton.click()
        }
        await PageLoadVerification.PageLoadingVerification(page)
    })

    await test.step('Verify Email Validation', async () => {

        await EmailValidation.InvalidEmail(page, 'invalidEmail', 'invalidEmail')
        await EmailValidation.UnmatchedEmails(page, 'email12@example.com', 'xxxxxxx@example.com')
        await EmailValidation.ValidEmail(page, 'email@test.com', 'email@test.com')

    })

    await test.step('Password Validation', async () => {

        await PasswordValidation.InvalidPassword(page, 'Password123', '3322222')
        await PasswordValidation.ValidPassword(page, 'Password123')

    })

    await test.step('Fill Personal', async () => {
        await PersonalData.fillPersonalDataParticular(page, '01234567L', 'P1234567')
        await PersonalData.fillPersonalDataEmpresa(page, 'H14322358')
        await PersonalData.fillPersonalData(page, 'John', 'Doe', 'Smith', '123 Main St', 'España', 'Madrid', 'Madrid', '28001', '912345678', '612345678')

    })

    await test.step('Validate with Wrong password structure', async () => {

        await PersonalData.SubmitWrongPasswordStructure(page, 'Pass12')
        await PersonalData.SubmitCorrectPasswordStructure(page, '#Password123')
    })


 


})