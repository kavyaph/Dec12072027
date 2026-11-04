import { Page } from "@playwright/test";
export class checkOutPage{
    constructor (private page: Page){}
    async enterFirstName(firstName:string){
        await this.page.fill('#first-name', firstName);

}
async enterLastName(lastName:string){
    await this.page.fill('#last-name', lastName);
}
async enterZipCode(zipCode: string){
    await this.page.fill('#postal-code', zipCode);
}
async clickContinue(){
    await this.page.click('#continue'); //<input class ..... id=continue   HTML code same for 1st anme and lastname
}
}