import { expect } from "@playwright/test"

export class Toast {
    
    constructor(page) {
        this.page = page
    }

    async containText(expectMessage) {
        const toast = this.page.locator('.toast')

        await expect(toast).toContainText(expectMessage)
        await expect(toast).not.toBeVisible({ timeout: 5000 })
    }
}