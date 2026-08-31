//@ts-check
import { expect } from "@playwright/test"

export class LoginPage {

    /**
     * 
     * @param {import('@playwright/test').Page } page 
     */
    constructor(page) {
        this.page = page
    }

    async visitLogin() {
        await this.page.goto('http://localhost:3000/admin/login')

        const loginForm = this.page.locator('.login-form')
        await expect(loginForm).toBeVisible()
    }

    /**
     * @param {string} email
     * @param {string} password
     */
    async submit(email, password) {
        await this.page.getByPlaceholder('E-mail').fill(email)
        await this.page.getByPlaceholder('Senha').fill(password)

        await this.page.getByRole('button', { name: 'Entrar' }).click()
    }


    /**
     * 
     * @param {string | string[]} text 
     */
    async alertHaveText(text) {
        const alert = this.page.locator('span[class$=alert]')
        await expect(alert).toHaveText(text)
    }

}