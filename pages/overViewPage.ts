import { expect, Page } from "@playwright/test";
export class overViewPage{
    constructor(private page:Page){}
    async clickFinish(){
        await this.page.click('#finish');
    }
    async verifyOrderSuccess(){

         await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!')
    }

}