import { test, expect, chromium } from '@playwright/test';
let browser1;
/** @type {import('@playwright/test').Page} */
let page;
let page1;
let context1;

class Section5
{
    async chapter22()
    {
browser1 = await chromium.launch({ headless: false , args: ['--start-maximized']});
      context1 = await browser1.newContext({
    viewport: null
          });

       //  page = await context1.newPage();
       //    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

           page1=await context1.newPage();
           await page1.goto("https://rahulshettyacademy.com/client/#/auth/login");
        }
    }

test ( 'testone',async()=>{
const obj=new Section5()
await obj.chapter22();
await page.locator("//input[@id='username']").fill("Anshul");
await page.locator("//input[@id='password']").fill("123456");
const blinking_link=page.locator("//a[contains(text(),'Material')]");

//Radio Buttons
await page.locator("//label[2] //span[@class='checkmark']").click();
await page.locator("//button[text()='Okay']").click();
//static Dropdown
const dropdown=page.locator ("//select[@class='form-control']");
await dropdown.selectOption("consult");
await page.pause();

//To Check Whether Radio Button Is Checked Or Not 
//Assetion
await expect(page.locator("//label[2] //span[@class='checkmark']")).toBeChecked()
//Boolean
console.log(await page.locator("//label[2] //span[@class='checkmark']").isChecked())

await page.locator("//input[@id='terms']").click();
await expect(page.locator("//input[@id='terms']")).toBeChecked()
// To Uncheck Chechbox 
await page.locator("//input[@id='terms']").uncheck()
//To Check whether Checkbox isUnchecked 
expect (await page.locator("//input[@id='terms']").isChecked()).toBeFalsy();
await expect(blinking_link).toHaveAttribute("class","blinkingTexts")
console.log("Blinking Over");
    });


    test('Parent&Child Window' ,async()=>{

const obj=new Section5()
await obj.chapter22();
const blinking_link=page.locator("//a[contains(text(),'Material')]");

const[newPage,newpage2]=await Promise.all([

context1.waitForEvent('page'),
blinking_link.click(),

//code

])

const text =await newPage.locator(".red").innerText();
console.log(text);


    });

    
    
    
    
    