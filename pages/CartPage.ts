import {expect, Page} from "@playwright/test";
export class cartPage {
    constructor(private page:Page) {}
    async veriFyProduct(){
        await expect(this.page.getByText('Sauce Labs Backpack')).toBeVisible();
        await expect(this.page.getByText('Sauce Labs Bike Light')).toBeVisible();

    }
    async CheckOut(){
        await this.page.getByRole('button',{name:'checkout'}).click();
    }
        
}

    