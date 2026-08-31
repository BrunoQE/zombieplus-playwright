import { test as base, expect } from '@playwright/test'

import { LoginPage } from '../pages/LoginPage'
import { Toast } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage'
import { Login } from '../api/Login'
import { MoviesApi } from '../api/MoviesApi'
import { LandingPage } from '../pages/LandingPage';

const test = base.extend({
    page: async ({ page, request }, use) => {
        await use({
            page,
            request,
            loginPage: new LoginPage(page),
            toast: new Toast(page),
            moviesPage: new MoviesPage(page),
            loginApi: new Login(request),
            moviesApi: new MoviesApi(request),
            landingPage: new LandingPage(page)
        })
    }
})

export { test, expect }