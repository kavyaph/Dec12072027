import { Page } from "@playwright/test";
export class ProductPage{
    constructor (private page:Page){}
    async getProductCount() {
        await this.page.locator('.inventory_item').first().waitFor(); // this line is added cuz webkit was faliling to count 6 product so thgis ensure 1, Wait for at least one product and Then count all products..
        return await this.page.locator('.inventory_item').count() //Returns the count back to the test.

    }
    async addToCart() {
        await this.page.locator('#add-to-cart-sauce-labs-backpack').click(); // getByRole('button',{name:'Add to cart'}).click();
        await this.page.locator('#add-to-cart-sauce-labs-bike-light').click();// if multipele product is there and have add to cart for all product we can use filter .locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' }).getByRole('button', { name: 'Add to cart' }).click();
    }
    async goToCrat(){
        return await this.page.locator('.shopping_cart_badge').textContent(); //textContent() will alwaays return a string so we make sure in testcalss expect(cartCount).toBe("2"); add that " "
    }
    async clikCart(){
        await this.page.locator('.shopping_cart_link').click();

    }
}


const array = [1,2,3,3,4,5,5,6]
const uniquarr = [...new Set(array)]