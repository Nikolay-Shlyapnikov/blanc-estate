const designs=[
 ['classic','Classic','../','Архитектура крупным планом и слайдер с тремя направлениями.'],
 ['panorama','Panorama','../panorama/','Панорамный интерьер, крупный заголовок и лаконичное меню.'],
 ['atelier','Atelier','../atelier/','Светлая палитра, арочные фотографии и выразительный курсив.'],
 ['atlas','Atlas','../atlas/','Бордовый фон и интерактивный выбор региона на первом экране.'],
 ['original','Blanc Estate','https://blanc-estate.ru/','Исходный сайт агентства с подбором недвижимости в Дубае.']
]
const grid=document.querySelector('.grid')
const footer=document.querySelector('footer')
const copy=document.querySelector('#copy')
designs.forEach(([id,name,url,text],index)=>{
 const old=id==='original'
 const target=old?document.querySelector('#original'):grid
 target.insertAdjacentHTML('beforeend',`<article>
 <a href="${url}" target="_blank" rel="noopener">
 <div class="screen"><img src="${id}1440.webp" alt="Превью сайта ${name}"></div>
 <div class="title">${old?'':'<small>0'+(index+1)+'</small>'}${name}<span>Открыть ↗</span></div></a>
 <p>${text}</p>${old?'':'<button aria-pressed="false">Выбрать</button>'}</article>`)
})
const modes=document.querySelectorAll('.switch button')
modes.forEach((mode,i)=>mode.onclick=()=>{
 modes.forEach(b=>b.setAttribute('aria-pressed',b===mode))
 document.body.classList.toggle('mobile',!!i)
 Array.from(document.images).forEach((img,j)=>img.src=designs[j][0]+(i?'390':'1440')+'.webp')
})
const choices=document.querySelectorAll('article button')
function select(id){
 const i=designs.findIndex(d=>d[0]===id)
 const active=i>=0 && i<choices.length
 const url=new URL(location.href)
 if(active)url.searchParams.set('choice',id)
 else url.searchParams.delete('choice')
 url.hash=''
 history.replaceState(null,'',url)
 choices.forEach((b,j)=>{
  b.setAttribute('aria-pressed',i===j)
  b.textContent=i===j?'✓ Выбрано':'Выбрать'
 })
 footer.hidden=!active
 footer.querySelector('output').textContent=active?'0'+(i+1)+' · '+designs[i][1]:''
 copy.textContent='Скопировать ссылку'
}
choices.forEach((b,i)=>b.onclick=()=>select(b.getAttribute('aria-pressed')==='true'?null:designs[i][0]))
document.querySelector('#clear').onclick=()=>select(null)
copy.onclick=async()=>{
 const url=location.href.split('#')[0]
 try{
  await navigator.clipboard.writeText(url)
  copy.textContent='Ссылка скопирована'
 }catch{window.prompt('Скопируйте ссылку',url)}
}
const initial=new URLSearchParams(location.search).get('choice')
if(initial)select(initial)
