import{test} from '@playwright/test'

async function Allproduct(page) {
    await page.goto('https://www.myntra.com/boy-tshirts');
    const bothproduct= await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //li[@class="product-base"]/descendant::div[@class="product-price"]/child::span[not(@class) and text()]');
    const innertxt= await bothproduct.allInnerTexts();
    console.log(innertxt);

    const prdmaping= innertxt.map(replacenum=>(Number(replacenum.replace('Rs. ',''))));
    console.log("The min product  ;",prdmaping)

    const prdminvalue = Math.min(...prdmaping);
    console.log("The min value: ",prdminvalue);

   const print= await productName(page,prdminvalue)
    console.log(print);
  
}
async function productName(page,prdminvalue) {

     const finalname= page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${prdminvalue}' or not(@class) and normalize-space()='Rs. ${prdminvalue}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`);
    const print=await finalname.allInnerTexts();
    
    return print
    await 
    console.log('helo ajay chandrea')
}
