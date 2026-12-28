import { readFile, writeFile, rm } from 'node:fs/promises'
import { render } from '../.ssr/entry-server.js'
const path = new URL('../dist/index.html', import.meta.url)
let html = await readFile(path,'utf8')
html = html.replace('<div id="root"></div>',()=>'<div id="root">'+render()+'</div>')
// Supply the confirmed public origin at deployment: SITE_URL=https://your-domain.example npm run build
const raw = process.env.SITE_URL ?? ''
if(raw){
 const site = new URL(raw)
 if(!['http:','https:'].includes(site.protocol) || site.search || site.hash) throw new Error('SITE_URL must be an absolute site URL')
 const url = site.href.endsWith('/')?site.href:site.href+'/'
 const escape = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')
 html = html.replace('<!-- production-domain-metadata -->','<link rel="canonical" href="'+escape(url)+'"><meta property="og:url" content="'+escape(url)+'"><meta property="og:image" content="'+escape(new URL('images/haridwar-residences.webp',url).href)+'"><meta name="twitter:image" content="'+escape(new URL('images/haridwar-residences.webp',url).href)+'">')
 {
 const re = /<script type="application\/ld\+json">([^<]+)<\/script>/
 html=html.replace(re,(_,json)=>{const data=JSON.parse(json);data.url=url;data.logo=new URL('images/rk-prime-logo.webp',url).href;data.image=new URL('images/haridwar-residences.webp',url).href;return '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'})
 }
 await writeFile(new URL('../dist/sitemap.xml',import.meta.url),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+escape(url)+'</loc></url></urlset>')
 await writeFile(new URL('../dist/robots.txt',import.meta.url),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',url).href+'\n')
} else {
 console.warn('SITE_URL not set: canonical, absolute social image and sitemap will be generated once the final domain is configured.')
}
await writeFile(path,html)
await rm(new URL('../.ssr',import.meta.url),{recursive:true,force:true})
console.log('Pre-rendered React homepage for crawlable HTML.')
