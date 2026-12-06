import { test, expect, chromium } from '@playwright/test';
let browser;
/** @type {import('@playwright/test').Page} */
let page;
let context;

class Section6
{
    async chapter22()
    {
browser = await chromium.launch({ headless: false , args: ['--start-maximized']});
      context = await browser.newContext({
    viewport: null
          });
           page=await context.newPage();
           await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        }
    }

    test ('Section 6',async()=>{
         let product_name="Zara Coat 3";   
    
    const obj=new Section6()
    await obj.chapter22();
    await page.locator("//input[@id='userEmail']").fill("anshulshukla168@gmail.com")
    await page.locator("//input[@id='userPassword']").fill("123456")
    await page.locator("//input[@id='login']").click()
    await page.waitForTimeout(5000);
    let prod_name= page.locator("//h5 //b")
    let prod_name_count=await page.locator("//h5 //b").count();
    console.log(prod_name_count);
    await page.waitForTimeout(5000);
   console.log("Before loop");
    for(let i=0;i<prod_name_count;i++)
    {
        console.log("inside for loop")
        let name=await prod_name.nth(i).innerText();
       
        if(name.toLowerCase()===product_name.toLowerCase())
        {
            console.log ("inside if block ")
            await page.locator("//button[normalize-space()='Add To Cart']").nth(i).click();
        }
    }
     
    await page.locator("//button[@routerlink='/dashboard/cart']").click();
    await page.locator("//div //li").first().waitFor() // Wait For Untill The first element Is Visible 
   const bool= await page.locator("//div[@class='cartSection']  //h3").isVisible() // check whether this element is visible or not 
   //const bool=await page.locator(h3:has-text('Zara Coat 3')).isvisible() // Locator Based On Tag Name + Text 
   expect(bool).toBeTruthy() // Assetion checking true=true 
 //   console.log("After Loop");
 await page.locator("//button[text()='Checkout']").click()
 await page.locator("//div //img").waitFor()
 const bool1=await page.getByText("ZARA COAT 3").isVisible() // Locator Based On Tag Name + Text 
   expect(bool1).toBeTruthy()
   await page.locator("//input[@class='input txt']").first().fill("123456")
   await page.locator("//input[@class='input txt']").last().fill("Anshul")
   await page.locator("//input[@name='coupon']").fill("rahulshettyacademy")
   await page.locator("//button[text()='Apply Coupon']").click()
   await page.getByText("* Coupon Applied").waitFor()
   await page.getByPlaceholder("Select Country").pressSequentially("Ind") // fill letters one by one 
   await page.locator(".ta-results").first().waitFor()
   await page.locator("//section //button").nth(2).click();
   await page.locator(".action__submit").click()
   await expect( page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
  // await page.getByText("Thankyou for the order. ").waitFor();
  const order_no= await page.locator("//td //label").last().innerText()
  console.log (order_no);
  //await page.waitForTimeout(10000);
  await page.locator("//button[@routerlink='/dashboard/myorders']").click()
  //await page.getByLabel(" Orders History Page ").click()
 // await page.locator(".container").first().waitFor();
  //await page.waitForTimeout(50000);
  await page.locator("//tbody //th").first().waitFor({
    state: 'visible',
    timeout: 15000
}); // Explicit Wait (Condition-based wait).
 let order_id= page.locator("//tbody //th")
 let order_count=await page.locator("//tbody //th").count();
 console.log(order_count)
 for(let i=0;i<order_count;i++)
 {
    console.log("inside for loop")
    let number=await order_id.nth(i).innerText()
    console.log(number);
    if (order_no.includes(number))

    {
        console.log ("items matched")
        await page.locator("//td //button[text()='View']").nth(i).click();
        break;
    }
 }
   
   await page.pause();
    
        });
        
