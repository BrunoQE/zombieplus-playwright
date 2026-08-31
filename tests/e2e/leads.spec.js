import { test, expect } from '../support';
import { faker } from '@faker-js/faker';

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  const fullName = faker.person.fullName()
  const email = faker.internet.email()

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()

  await page.landingPage.submidLeadForm(fullName, email)

  const expectMessage = 'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  await page.toast.containText(expectMessage)
});

test('não deve cadastrar quando o email ja existe', async ({ page, request }) => {
  const fullName = faker.person.fullName()
  const email = faker.internet.email()

  const newLead = await request.post('http://localhost:3333/leads', {
    data: {
      name: fullName,
      email: email
    }
  })

  expect(newLead.ok()).toBeTruthy()

  await page.landingPage.visit()

  await page.landingPage.openLeadModal()
  await page.landingPage.submidLeadForm(fullName, email)

  const expectMessageFail = 'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  await page.toast.containText(expectMessageFail)
});

test('devo validar que email valido é obrigatório', async ({ page }) => {

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()

  await page.landingPage.submidLeadForm('Bruno Souza', 'bruno.souza.example.com')

  await page.landingPage.alertToHaveText('Email incorreto')
})

test('campo nome completo é obrigatório', async ({ page }) => {

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()

  await page.landingPage.submidLeadForm('', 'bruno.souza@example.com')

  await page.landingPage.alertToHaveText('Campo obrigatório')
})

test('campo email é obrigatório', async ({ page }) => {

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()

  await page.landingPage.submidLeadForm('Bruno Souza', '')

  await page.landingPage.alertToHaveText('Campo obrigatório')
})

test('campo email e nome é obrigatório', async ({ page }) => {

  await page.landingPage.visit()
  await page.landingPage.openLeadModal()

  await page.landingPage.submidLeadForm('', '')

  await page.landingPage.alertToHaveText(['Campo obrigatório', 'Campo obrigatório'])
})