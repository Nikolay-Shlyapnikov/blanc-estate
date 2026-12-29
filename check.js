const {chromium,expect}=require('@playwright/test')
const fs=require('node:fs')
fs.mkdirSync('previews',{recursive:true})
const server=require('node:http').createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file='dist'+path+(path.endsWith('/')?'index.html':'')
 if(!fs.existsSync(file)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'js':'text/javascript','css':'text/css','html':'text/html; charset=utf-8'})[file.split('.').pop()]||'application/octet-stream')
 fs.createReadStream(file).pipe(res)
})
async function run(){
 server.listen(0,'127.0.0.1')
 await require('node:events').once(server,'listening')
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const page=await browser.newPage()
 const base='http://127.0.0.1:'+server.address().port
 for(const width of [1440,1024,768,390,320]){
 await page.setViewportSize({width,height:850})
 await page.goto(base+'/designs/')
 await expect(page.locator('article')).toHaveCount(3)
 await expect(page.locator('.grid .title')).toContainText(['Panorama','Classic'])
 await page.getByText('Телефон',{exact:true}).click()
 await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())))
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 await page.locator('article button').last().click()
 await page.reload()
 await expect(page.locator('output')).toContainText('Classic')
 await page.getByText('Компьютер',{exact:true}).click()
 await page.screenshot({path:'previews/gallery'+width+'.jpg'})
 for(const theme of ['panorama','atelier','atlas']){
  await page.goto(base+'/'+theme+'/')
  await page.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finish())))
  await page.screenshot({path:'previews/'+theme+width+'.jpg'})
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),theme+width).toBe(width)
  if(theme==='atlas')await page.locator('.region').nth(1).click()
  await page.locator('#about button').click()
  if(theme==='atlas')await expect(page.locator('[name=city]')).toHaveValue('Подмосковье')
  await page.keyboard.press('Escape')
  await page.locator('main h2 a').click()
  await expect(page).toHaveURL(base+'/'+theme+'/blog/')
 }
 for(const [,path] of fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/ru(\/[^<]*)<\/loc>/g)){
 await page.goto(base+path)
 await expect(page.locator('h1')).toHaveCount(1)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
 for(const link of await page.locator('a[href^="/"]').evaluateAll(links=>links.map(a=>a.pathname)))expect(fs.existsSync('dist'+link+'index.html')).toBe(true)
 if(path!='/')continue
 await page.screenshot({path:'previews/'+width+'.jpg'})
 await page.click('[aria-label="Вперёд"]')
 await page.click('.hero .cta')
 await expect(page.locator('[name=city]')).toHaveValue('Подмосковье')
 await page.keyboard.press('Escape')
 await page.click('#menu')
 await expect(page.locator('nav')).toBeVisible()
 }
 }
 }finally{await browser.close()}
}
run().finally(()=>server.close())

