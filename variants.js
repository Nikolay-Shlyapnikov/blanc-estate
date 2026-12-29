module.exports=({theme,places,arrow,button,cards})=>{
 const locations=places.map(p=>`<a href="/${p.slug}/">${p.city}</a>`).join('')
 const tag='<small>Агентство элитной недвижимости</small>'
 const intro={
 panorama:`<div class="cinema">
 <img src="/assets/panorama.webp" alt="">
 <div>${tag}<h1>Резиденции в Москве,<br>Подмосковье и Дубае</h1></div>
 <aside>${button}<a href="#places">Направления ${arrow}</a></aside></div>`,
 atelier:`<div class="salon">${tag}<h1>Дом, в котором<br><em>хочется остаться</em></h1>
 <div class="triptych"><div><p>Подбираем городские квартиры и загородные дома. Ведём сделку от первой встречи до передачи ключей.</p>${button}</div>
 <img src="/assets/living.jpg" alt="Гостиная в светлых тонах"><div>${locations}</div></div></div>`,
 atlas:`<div class="map" id="places"><div>${tag}<h1>Где вы хотите жить?</h1>
 ${places.map((p,i)=>`<button class="region" aria-pressed="${!i}"><small>0${i+1}</small>${p.city}${arrow}</button>`).join('')}
 ${button}</div><div class="frames">${places.map((p,i)=>`<a href="/${p.slug}/" ${i?'hidden':''}><img src="/assets/${p.image}" alt=""><span>${p.city} ${arrow}</span></a>`).join('')}</div></div>`
 }
 const process=`<section id="about"><div><small>Об агентстве</small><h2>Как мы работаем</h2></div>
 <div>${[
 ['Знакомство','Обсуждаем ваши планы, бюджет и сроки переезда. Отмечаем на карте привычные маршруты и определяем районы поиска.'],
 ['Персональный подбор','Сравниваем планировки, виды из окон и окружение дома. Отправляем подборку с комментариями брокера по каждому варианту.'],
 ['Просмотры и сделка','Встречаемся на объекте или проводим видеопоказ. Обсуждаем условия с продавцом и сопровождаем вас до передачи ключей.']
 ].map(([name,text],i)=>`<details ${i?'':'open'}><summary>0${i+1} &nbsp; ${name}</summary><p>${text}</p></details>`).join('')}${button}</div></section>`
 const regions=`<section id="places"><h2>Направления</h2>${cards()}</section>`
 return intro[theme]+(theme==='atlas'?'':theme==='atelier'?process:regions)+(theme==='atelier'?regions:process)+
 `<section><h2><a href="/blog/">Журнал ↗</a></h2>${cards(true)}</section>`
}
