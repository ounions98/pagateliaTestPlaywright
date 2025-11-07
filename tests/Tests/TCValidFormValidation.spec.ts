import { test } from '@playwright/test';

import * as PageLoadVerification from '../POM/PageLoadVerification'
import * as EmailValidation from '../POM/EmailValidation'
import * as PersonalData from '../POM/PersonalData'
import * as PasswordValidation from '../POM/PasswordValidation'

test('User Registration Tests', async ({ page }) => {


        await page.goto('https://development.pagatelia.com/alta')
        const ClosecookiesButton = page.getByRole('button', { name: 'Cerrar' })
        if (await ClosecookiesButton.isVisible()) {
            await ClosecookiesButton.click()
        }
        await PageLoadVerification.PageLoadingVerification(page)
        await EmailValidation.ValidEmail(page, 'email_1243@test.com', 'email_1243@test.com')
        await PasswordValidation.ValidPassword(page, 'Password@123')
        await PersonalData.fillPersonalDataParticular(page, '01234567L', 'P1234567')
        await PersonalData.fillPersonalDataEmpresa(page, 'B14322358')
        await PersonalData.fillPersonalData(page, 'John', 'Doe', 'Smith', '123 Main St', 'España', 'Madrid', 'Madrid', '28001', '912345678', '612345678')
        await PersonalData.AcceptTermsAndConditions(page)
    



})