const fs=require('node:fs')
const places=require('./content')
const root=process.env.SITE_URL || 'https://blanc-estate.ru'
const prefix=new URL(root).pathname.replace(/\/$/,'')
const urls=[]
fs.cpSync('assets','dist/assets',{recursive:true})
fs.cpSync('gallery','dist/designs',{recursive:true})
const arrow='<svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 12h21m-8-8 8 8-8 8"/></svg>'
const logo='<a class="logo" href="/">BLANC<span>ESTATE</span></a>'
const nav='<a href="/#places">Недвижимость</a><a href="/#about">Об агентстве</a><a href="/blog/">Блог</a><a href="/#contacts">Контакты</a>'
const phone='<a href="tel:+971506910860">+971 50 691 0860</a>'
const button=`<button class="cta" data-pick>Подобрать недвижимость ${arrow}</button>`
const cards=(blog=false)=>`<div class="grid">${places.map(p=>`<a href="/${blog?'blog/'+p.post:p.slug}/"><img loading="lazy" src="/assets/${blog?p.cover:p.image}" alt=""><small>${blog?p.city:'Недвижимость'}</small><div>${blog?p.title:p.city} ${arrow}</div></a>`).join('')}</div>`
function page(path,title,description,content,place=places[0]){
 const url=root+path
 urls.push(url)
 const article=path.includes(place.post)
 const photo=root+'/assets/'+(article?place.cover:place.image)
 for(const theme of ['', 'panorama','atelier','atlas']){
 const dir='dist'+(theme?'/'+theme:'')+path
 fs.mkdirSync(dir,{recursive:true})
 const home=path==='/'
 const view=theme && home?require('./variants')({theme,places,arrow,button,cards}):content
 fs.writeFileSync(dir+'index.html',`<!doctype html><html lang="ru"><head>
 ${theme?'<meta name="robots" content="noindex"><link rel="preload" as="style" href="/assets/variants.css">':''}
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Blanc Estate</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}"><meta property="og:image" content="${photo}"><meta property="og:title" content="${title}"><meta property="og:url" content="${url}">
<link rel="stylesheet" href="/assets/style.css"><script defer src="/assets/main.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...article?{'@type':'Article',headline:title,image:photo,author:{'@type':'Organization',name:'Blanc Estate'}}:{'@type':'RealEstateAgent',name:'Blanc Estate',telephone:'+971506910860'},url})}</script>
${theme?'<link rel="stylesheet" href="/assets/variants.css">':''}
</head><body class="${home?'home':''} ${theme}">
<header>${logo}<nav>${nav}</nav>${phone}${theme?button:''}<button id="menu" aria-label="Меню" aria-expanded="false"></button></header>
<main>${view}</main>
<footer id="contacts">${logo}${phone}<a href="mailto:blancestate@gmail.com">blancestate@gmail.com</a><a href="https://t.me/Agent_Ed">Telegram ↗</a>${button}</footer>
<dialog><button class="close" aria-label="Закрыть">×</button><h2>Подбор недвижимости</h2>
<form><label>Направление<select name="city">${places.map(p=>`<option ${p===place?'selected':''}>${p.city}</option>`).join('')}</select></label>
<label>Тип объекта<select name="type"><option>Квартира</option><option>Дом или вилла</option><option>Пентхаус</option><option>Апартаменты</option><option>Таунхаус</option></select></label>
<label>Ваши пожелания<textarea name="note" maxlength="500" placeholder="Бюджет, площадь, район"></textarea></label>
<p>Откроется чат с брокером. Проверьте и отправьте сообщение в Telegram.</p>
<button class="cta">Перейти в Telegram ${arrow}</button></form></dialog></body></html>`.replaceAll(/(href|src)="\//g, (match,key,index,html)=>{
 const variant=theme && !html.startsWith('assets/',index+match.length)?'/'+theme:''
 return `${key}="${prefix}${variant}/`
 }))
 }
}
page('/','Элитная недвижимость в Москве, Подмосковье и Дубае','Подбор квартир, пентхаусов и загородных домов в Москве, Московской области и Дубае с агентством Blanc Estate.',`
<div class="hero">
${places.map((p,i)=>`<img class="slide ${i?'':'active'}" src="/assets/${p.image}" alt="" fetchpriority="${i?'low':'high'}">`).join('')}
<div class="copy"><div class="label">Агентство элитной недвижимости</div>
<h1>Недвижимость<br><span aria-live="polite">в Москве</span></h1>${button}</div>
<div class="controls"><div class="arrows"><button aria-label="Назад">${arrow}</button><button aria-label="Вперёд">${arrow}</button><b>01</b><i></i>03</div>
<div class="tabs">${places.map((p,i)=>`<button data-where="${p.where}" aria-pressed="${!i}">${p.city}</button>`).join('')}</div></div></div>
<section id="places"><h2>Направления</h2>${cards()}</section>
<section id="about"><div class="label">Об агентстве</div><div><h2>Blanc Estate</h2><p>Помогаем выбрать квартиру или дом в Москве, Подмосковье и Дубае. Начинаем с разговора о том, как проходит ваш день и что вы хотите изменить с переездом.</p><p>Составляем подборку, организуем личные и дистанционные показы, ведём переговоры с собственником или застройщиком и сопровождаем сделку.</p>${button}</div></section>
<section><h2><a href="/blog/">Блог ↗</a></h2>${cards(true)}</section>`)
page('/blog/','Блог о недвижимости','Советы по выбору квартир и домов в Москве, Подмосковье и Дубае.',`<section><h1>Блог о недвижимости</h1>${cards(true)}</section>`)
for(const p of places){
 page('/'+p.slug+'/','Элитная недвижимость '+p.where,p.intro,`<section><a href="/#places">← Направления</a><h1>Недвижимость ${p.where}</h1><p>${p.intro}</p>${button}<img class="wide" src="/assets/${p.image}" alt="Архитектурная иллюстрация">
 ${p.areas.map(([name,text])=>`<div class="row"><h3>${name}</h3><p>${text}</p></div>`).join('')}
 <a class="related" href="/blog/${p.post}/">${p.title} ↗</a></section>`,p)
 page('/blog/'+p.post+'/',p.title,p.lead,`<article><a href="/blog/">← Блог</a><h1>${p.title}</h1><p>${p.lead}</p><img class="wide" src="/assets/${p.cover}" alt="">
 ${p.body.map(([heading,...paras])=>`<h2>${heading}</h2>${paras.map(t=>`<p>${t}</p>`).join('')}`).join('')}
 <a class="related" href="/${p.slug}/">Недвижимость ${p.where} ↗</a></article>`,p)
}
fs.writeFileSync('dist/sitemap.xml',`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url=>`<url><loc>${url}</loc></url>`).join('')}</urlset>`)
fs.writeFileSync('dist/robots.txt',`User-agent: *
Allow: /
Sitemap: ${root}/sitemap.xml`)
