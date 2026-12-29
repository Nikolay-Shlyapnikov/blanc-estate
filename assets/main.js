const menu=document.querySelector('#menu')
const header=document.querySelector('header')
header.onclick=e=>{
 const open=e.target===menu && !header.classList.contains('open')
 header.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
const dialog=document.querySelector('dialog')
const form=dialog.querySelector('form')
const regions=document.querySelectorAll('.region')
const frames=document.querySelectorAll('.frames a')
regions.forEach((region,index)=>region.onclick=()=>{
 regions.forEach((item,i)=>{
  item.setAttribute('aria-pressed',i===index)
  frames[i].hidden=i!==index
 })
 form.elements.city.selectedIndex=index
})
document.querySelectorAll('[data-pick]').forEach(btn=>btn.onclick=()=>dialog.showModal())
dialog.querySelector('.close').onclick=()=>dialog.close()
form.onsubmit=e=>{
 e.preventDefault()
 const {city,type,note}=Object.fromEntries(new FormData(form))
 location.href='https://t.me/Agent_Ed?text='+encodeURIComponent(`Здравствуйте! Интересует подбор недвижимости. ${city}, ${type}. ${note}`)
}
const tabs=document.querySelectorAll('.tabs button')
const slides=document.querySelectorAll('.slide')
let current=0
function show(index){
 current=(index+tabs.length)%tabs.length
 tabs.forEach((tab,i)=>{
   tab.setAttribute('aria-pressed',i===current)
   slides[i].classList.toggle('active',i===current)
 })
 document.querySelector('h1 span').textContent=tabs[current].dataset.where
 document.querySelector('.arrows b').textContent='0'+(current+1)
 document.querySelector('.arrows i').style.setProperty('--pos',current*100+'%')
 form.elements.city.selectedIndex=current
}
tabs.forEach((tab,i)=>tab.onclick=()=>show(i))
document.querySelectorAll('.arrows button').forEach((btn,i)=>btn.onclick=()=>show(current+(i?1:-1)))
let start
const hero=document.querySelector('.hero')
if(hero){
 hero.ontouchstart=e=>start=e.touches[0].clientX
 hero.ontouchend=e=>{
  const delta=start-e.changedTouches[0].clientX
  if(Math.abs(delta)>70)show(current+Math.sign(delta))
 }
}
