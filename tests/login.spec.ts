import { test, expect, TestInfo } from '@playwright/test';
import {LoginPage} from '../pages/login_page';
import {HomePage} from '../pages/home_page';
import {ADMIN, KathflixApi} from '../api_helper/kathflix_api';
import { afterEach, beforeEach } from 'node:test';
import { CatalogoPage } from '../pages/catalogo_page';
import { filme } from '../teste_data_admin/filme';

const SENHA_USUARIO_TESTE = 'Senha123';
//Apenas os cenarios listados aqui{pelo nome do teste} precisa de um usuário criado 
const CENARIOS_COM_USUARIO = ['Login com sucesso','Acessar Perfil']

let loginPage: LoginPage;
let homePage: HomePage;
let catalogoPage: CatalogoPage;
const api = new KathflixApi();
let prefixo: string;
let createUser: string;
let filmeId:number;

function precisaDoUsuario(testInfo: TestInfo): boolean{

     return CENARIOS_COM_USUARIO.some((nome) => testInfo.title.includes(nome));

}

test.beforeEach(async ({page}, testInfo) => {
    loginPage = new LoginPage(page)
    homePage= new HomePage(page)

    if(precisaDoUsuario(testInfo)){
        prefixo = `autoLogin-${Date.now()}-${testInfo.workerIndex}`
        createUser = await api.criarUsuario(prefixo, SENHA_USUARIO_TESTE )
    }

    await loginPage.acessarSite();

});

test.beforeAll(async({page}) => {

     await api.loginAdmin()
     const movie =  await api.criarTitulo(filme)
     filmeId = movie.id

})


test.afterAll(async({}) => {

   await api.limparFilme(filmeId);

})

test.afterEach(async({},  testInfo) =>{
    if(precisaDoUsuario(testInfo)){
        await api.limparPorPrefixo(prefixo)
    }
}),

test("Login com sucesso", async ({ page }) => {

    await loginPage.login(createUser,SENHA_USUARIO_TESTE)
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.username).toHaveText('Usuário Automacao')

})

test("Login com Senha Invalida", async ({page}) => {

    await loginPage.login(ADMIN.email, ",-,")
    await expect(loginPage.error).toHaveText('E-mail ou senha inválidos')
    
})

test('Acessar Perfil', async({page})=> {

    await loginPage.login(createUser,SENHA_USUARIO_TESTE)
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.profile).toBeVisible();
    await homePage.accesarPerfil();
    await expect(page).toHaveURL(/profile.html/)

})



