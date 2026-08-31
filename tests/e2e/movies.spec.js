import { test } from '../support'
import movies from '../support/fixtures/movies.json'


test('deve poder cadastrar um novo filme', async ({ page }) => {
    const data = movies.todo_mundo_quase_morto
    await page.loginPage.visitLogin()
    await page.loginPage.submit('admin@zombieplus.com', 'pwd123')
    await page.moviesPage.isLoggedIn()

    const token = await page.loginApi.loginApi()
    await page.moviesApi.cleanMovies(token, data.title)

    await page.moviesPage.create(data.title, data.overview, data.company, data.release_year)
    await page.toast.containText('Cadastro realizado com sucesso!')

})