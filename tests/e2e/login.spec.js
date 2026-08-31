import { test } from '../support'

test('deve logar como administrador', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('admin@zombieplus.com', 'pwd123')

    await page.moviesPage.isLoggedIn()
})

test('não deve logar com uma senha incorreta', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('admin@zombieplus.com', 'pwd1234')

    const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
    await page.toast.containText(message)
})

test('não deve logar com o campo email vazio', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('', 'pwd123')

    await page.loginPage.alertHaveText('Campo obrigatório')
})

test('não deve logar com o campo password vazio', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('mano@gmail.com', '')

    await page.loginPage.alertHaveText('Campo obrigatório')
})

test('não deve logar quando nenhum campo é preenchido', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('', '')

    await page.loginPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
})

test('não deve logar quando email é invalido', async ({ page }) => {
    await page.loginPage.visitLogin()

    await page.loginPage.submit('www.br.com.br', 'pwd123')

    await page.loginPage.alertHaveText('Email incorreto')
})