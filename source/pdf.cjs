// Run from the repository root. All media and fonts are local.
const fs=require('node:fs')
const path=require('node:path')
const {chromium}=require('playwright')
const sharp=require('sharp')
const {PDFDocument}=require('pdf-lib')
const {pdf}=require('./content.cjs')
const pages=require('./pages.cjs')
async function run(){
  const css=fs.readFileSync(path.join(__dirname,'print.css'),'utf8')
  let html=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>나유성 | Full-Stack Portfolio</title><style>${css}</style></head><body>${pages}</body></html>`
  const media=new Set([...html.matchAll(/data-media="([^"]+)"/g)].map(m=>m[1]))
  for(const name of media){
    const src=path.resolve('docs/media',name)
    const data=await sharp(src).resize({width:1850,withoutEnlargement:true}).flatten({background:'white'}).jpeg({quality:93,chromaSubsampling:'4:4:4'}).toBuffer()
    html=html.replaceAll('data-media="'+name+'"','src="data:image/jpeg;base64,'+data.toString('base64')+'"')
  }
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome'})
  try {
    const page=await browser.newPage({viewport:{width:1280,height:720}})
    await page.emulateMedia({media:'print'})
    await page.setContent(html,{waitUntil:'load'})
    const report=await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all(Array.from(document.images,i=>i.decode()))
      const errors=[]
      const sheets=[...document.querySelectorAll('.page')]
      for(const el of sheets){
        const box=el.getBoundingClientRect()
        const footer=el.querySelector('footer').getBoundingClientRect()
        const header=el.querySelector('header').getBoundingClientRect()
        for (const n of el.querySelectorAll('main *:not(br)')){
          const b=n.getBoundingClientRect()
          if(b.top<header.bottom+6 || b.bottom>footer.top-6 || b.left<box.left+40 || b.right>box.right-40){
            errors.push([el.id,n.tagName,n.textContent.slice(0,28),Math.round(b.top-box.top),Math.round(b.bottom-box.top)])
          }
        }
        for(const n of el.querySelectorAll('a')){
          if(n.hash && n.getAttribute('href').startsWith('#') && !document.getElementById(n.hash.slice(1))) errors.push([el.id,'bad destination'])
          if(n.getBoundingClientRect().height>62)errors.push([el.id,n.textContent,'link wraps'])
        }
        for (const container of el.querySelectorAll('main,.stack,.panel,.toc>div')){
          const items=Array.from(container.children)
          for (let i=1;i<items.length;i++){
            const a=items[i-1].getBoundingClientRect()
            const b=items[i].getBoundingClientRect()
            if(a.bottom>b.top+0.5 && a.right>b.left+0.5) errors.push([el.id,'section overlap',items[i].tagName])
          }
        }
        for(const n of el.querySelectorAll('main>.grid.grow')){
          for(const child of n.children) {
            if(child.getBoundingClientRect().bottom>n.getBoundingClientRect().bottom+7)errors.push([el.id,'vertical overflow',Math.round(child.getBoundingClientRect().bottom-n.getBoundingClientRect().bottom)])
          }
        }
        if(el.scrollWidth>1280||el.scrollHeight>720)errors.push([el.id,el.scrollWidth,el.scrollHeight])
      }
      return {count:sheets.length,errors}
    })
    if(report.errors.length){console.error(report.errors);throw Error('Page boundary check failed')}
    const raw=await page.pdf({preferCSSPageSize:true,printBackground:true,displayHeaderFooter:false,tagged:true,outline:true})
    const doc=await PDFDocument.load(raw)
    doc.setTitle('나유성 | Full-Stack Portfolio')
    doc.setAuthor('나유성 (Na Yusung)')
    doc.setSubject('신입 풀스택 개발자 포트폴리오 / 2026.12')
    doc.setCreator('Na Yusung')
    if(doc.getPageCount()!==report.count)throw Error('Unexpected page count')
    const bytes=await doc.save()
    const dest='docs/'+pdf
    fs.writeFileSync(dest,bytes)
    console.log(dest,doc.getPageCount(),'pages',bytes.length,'bytes')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
