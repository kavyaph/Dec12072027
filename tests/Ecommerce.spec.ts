import{test, expect} from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import { ProductPage } from "../pages/ProductPage";
import { cartPage } from "../pages/CartPage";
import { checkOutPage } from "../pages/CheckoutPage";
import { overViewPage } from "../pages/OverviewPage";
import { userData } from "../utils/TestData";
test('complete purchase flow', async({page}) => {
    const loginpage = new LoginPage(page);
    const productpage = new ProductPage(page);
    const cartpage = new cartPage(page);
    const checkoutpage = new checkOutPage(page);
    const Overviewpage = new overViewPage(page);
    await loginpage.naviagte();
    await loginpage.login(userData.username, userData.password);
    //await page.screenshot({path:'screenshot/01_loggedin_success.png', fullPage:true});
    const productCount = await productpage.getProductCount(); //return from the prodctpage calss
    console.log("productcount", productCount);
    expect(productCount).toBe(6);
    await productpage.addToCart();
    //await page.screenshot({path:'screenshot/02_product_added_to_cart.png',fullPage:true});
    const cartCount = await productpage.goToCrat(); //return from the prodctpage calss
    expect(cartCount).toBe("2");
    await productpage.clikCart();
    //await page.screenshot({path:'screenshot/03_click_cart.png', fullPage:true});
    await cartpage.veriFyProduct();
    await cartpage.CheckOut();
    await page.screenshot({path:'screenshot/04_checkout.png', fullPage:true});
    await checkoutpage.enterFirstName(userData.firstName);
    await checkoutpage.enterLastName(userData.lastName);
    await checkoutpage.enterZipCode(userData.zipCode);
    await checkoutpage.clickContinue();
    await Overviewpage.clickFinish();
    await Overviewpage.verifyOrderSuccess();
   // await page.screenshot({path:'screenshot/05_order-success.png',fullPage:true})
});


