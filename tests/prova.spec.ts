import { test, expect } from '@playwright/test';

const MEU_RM   = 'COLOQUE AQUI SEU RM'
const BASE_URL = 'https://prova.carvalho.cc';

test('submissão completa da prova', async ({ browser }) => {
  const context = await browser.newContext({
    extraHTTPHeaders: { 'x-exam-student-id': MEU_RM },
  });
  const page = await context.newPage();

  await page.goto(BASE_URL);

  // Dry-run banner should NOT appear
  await expect(page.locator('#dry-run-banner')).not.toBeVisible();

  // escreva o teste a partir daqui
  await page.getByLabel("Número de Matrícula").fill("251642")
  await page.getByLabel("Nome Completo").fill("Brunno Domingues")
  await page.getByLabel("URL do Repositório").fill("https://github.com/brunn-7/Prova_DS.git")
  await page.getByRole("button", {name : "Iniciar Prova"}).click()

  await page.getByLabel("Os testes devem ser simples e legíveis — evite complexidade desnecessária").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Executar um efeito colateral (ex: buscar dados, configurar uma inscrição) após a renderização").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Porque são os mais caros de escrever, executar e manter").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("A porcentagem do código de produção executada pela suite de testes").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Testa um único trecho de lógica de forma isolada, sem dependências externas").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Quantas vezes a função foi chamada e com quais argumentos").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Incluir na lista de dependências um valor que é reatribuído dentro do próprio efeito").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Don't Repeat Yourself — evite duplicar conhecimento ou lógica").click()
  await page.getByRole("button", {name : "Próxima"}).click()

  await page.getByLabel("Para manter o teste rápido e determinístico, sem depender de um serviço externo").click()
  await page.getByRole("button", {name : "Próxima"}).click()


  

  // Confirmar envio
  // Remover o comentário quando terminar de escrever o código
  // await expect(page.getByRole('heading', { name: 'Prova enviada!' })).toBeVisible();
});