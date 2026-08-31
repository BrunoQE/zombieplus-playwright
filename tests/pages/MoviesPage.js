//@ts-check
import { expect } from "@playwright/test"

export class MoviesPage {

    /**
     * 
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page
    }

    async isLoggedIn() {
        await this.page.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL(/.*admin/)
        await expect(this.page.locator('a[href="/logout"]')).toBeVisible()
    }

    /**
     * 
     * @param {string} title 
     * @param {string} overview 
     * @param {string} company 
     * @param {string} release_year 
     */
    async create(title, overview, company, release_year) {

        //no css
        //$ termina com
        //* contain
        //^ começa com
        await this.page.locator('a[href$="register"]').click()

        await this.page.getByLabel('Titulo do filme').fill(title)
        await this.page.getByLabel('Sinopse').fill(overview)

        await this.page.locator('#select_company_id').click()
        await this.page.locator('.react-select__option').filter({ hasText: company }).click()

        await this.page.locator('#select_year').click()
        await this.page.locator('.react-select__option').filter({ hasText: release_year }).click()

        await this.page.getByRole('button', { name: 'Cadastrar' }).click()
    }

}