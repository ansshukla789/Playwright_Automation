import { test, expect, chromium } from '@playwright/test';
let browser;
/** @type {import('@playwright/test').Page} */
let page;
let context;

class Section7
{
    async chapter38()
    {
browser = await chromium.launch({ headless: false , args: ['--start-maximized']});
      context = await browser.newContext({
    viewport: null
          });
           page=await context.newPage();
           await page.goto("https://rahulshettyacademy.com/angularpractice/");
        }
    }

    test ('Section 7',async()=>{
    const Slowerexpect= expect.configure({timeout:12000})
    test.setTimeout(60000)
    page.setDefaultTimeout(90000)
             let product_name="Zara Coat 3";   
        
        const obj=new Section7()
        await obj.chapter38();
        await page.getByLabel("Check me out if you Love IceCreams!").check()
        await page.getByLabel("Employed").check()
        await page.getByLabel("Gender").selectOption('Female')
        await page.getByRole("button",{name:'Submit'}).click({timeout:15000}) // 60 Sec ( I Want To Fail It After 10 sec but test overall time is 60 now 50 Sec Is wasting For that we use action timeout )
       const bool= await page.getByText("Success! The Form has been submitted successfully!.").isVisible()

       // 5 Sec Default Timeout for expect Assertion 
       // if it take more than 5 sec enter timeout manually in expect 
       await Slowerexpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
       console.log(bool)
    await page.getByPlaceholder("Password").fill("123456");
    await page.getByRole("Link",{name:'Shop'}).click();
    //Locator Chaning 
        page.locator("//app-card").filter({ hasText: 'Nokia Edge' }).getByRole("button", { name: 'Add' }).click(); 
    await page.pause();
    
    
    
    
    
    
    })