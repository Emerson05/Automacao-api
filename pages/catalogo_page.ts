import {Page,Locator} from '@playwright/test';


export class CatalogoPage{

    readonly page: Page;
    readonly search_input: Locator;
    readonly fav_btn: Locator;
    readonly catalog_empty: Locator;
    readonly section_catalog: Locator;


    constructor(page:Page){

        this.page = page;
        this.search_input = page.getByTestId('search-input');
        this.fav_btn  = page.getByTestId('fav-btn secondary');
        this.catalog_empty = page.getByTestId('catalog-empty');
        this.section_catalog = page.getByTestId('section-catalog')
    }

    async buscarFilme(nomeFilme: string){
        await this.search_input.fill(nomeFilme);
    }

    async favoritarFilme(card:Locator){

        await card.locator("#fav-toggle").click()
        
    }

    async cardFilme(nomeFilme:string): Promise<Locator>{
        return this.section_catalog.locator('.card').filter({
            hasText: nomeFilme
        })
    }


}
 
