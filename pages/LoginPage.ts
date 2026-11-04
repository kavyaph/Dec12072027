import{Page} from "@playwright/test";
export class LoginPage {
    constructor (private page: Page) {}
    async naviagte() 
    {
        await this.page.goto('https://www.saucedemo.com/');
}
async login(username:string , password: string)// method with parameters and # (ID) means find a element whos id is user-name
{
    await this.page.fill("#user-name", username)
    await this.page.fill("#password", password)
    await this.page.click("#login-button")
}
}