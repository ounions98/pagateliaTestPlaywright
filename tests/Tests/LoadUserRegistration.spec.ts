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
    

 


})