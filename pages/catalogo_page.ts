import {Page,Locator} from '@playwright/test';


export class CatalogoPage{
    readonly page: Page;
    readonly search_input: Locator;
    readonly fav_btn: Locator;


    constructor(page:Page){

        this.page = page;
        this.search_input = page.getByTestId('search-input');
        this.fav_btn  = page.getByTestId('fav-btn secondary');
    }

    async buscarFilme(nomeFilme: string){
        await this.search_input.fill(nomeFilme);
    }

    async favoritarFilme(){

        await this.fav_btn.click()
        
    }


}
 
