'use strict';
const courses = [
  {title:'Кружка с отпечатком',type:'Ручная лепка',duration:120,price:2400,tone:'#ac6143',detail:'Раскатайте пласт, сверните корпус и прикрепите ручку. Фактуру оставьте тканью или листом.',slots:[['19 декабря · 12:00',4],['20 декабря · 15:00',1]]},
  {title:'Пиала на круге',type:'Гончарный круг',duration:90,price:2800,tone:'#6b8469',detail:'Освойте центровку глины и вытяните стенки небольшой пиалы под руководством мастера.',slots:[['19 декабря · 16:00',2],['20 декабря · 11:00',0]]},
  {title:'Тарелка из пласта',type:'Ручная лепка',duration:120,price:2600,tone:'#bf964c',detail:'Сформируйте бортик и нанесите рисунок на плоскую тарелку. Инструменты и первый обжиг включены.',slots:[['20 декабря · 14:00',3]]}
];
const main = document.querySelector('main');
const rub = value => new Intl.NumberFormat('ru-RU').format(value)+' ₽';
let filter='Все техники', current=0, slot=0, count=1;
function show(markup) {
  main.innerHTML=markup;
  const title=main.querySelector('h1');
  title.tabIndex=-1;
  title.focus();
}
function catalog(){
  show('<h1>Мастер-классы</h1><p>Выберите, что хотите сделать из глины. Материалы и обжиг входят в стоимость.</p><label for="tech">Техника</label><select id="tech"></select><div class="grid"></div>');
  const tech=main.querySelector('#tech');
  for(const name of ['Все техники','Ручная лепка','Гончарный круг']) tech.add(new Option(name,name));
  tech.value=filter;
  function cards(){
    const grid=main.querySelector('.grid');
    grid.innerHTML='';
    courses.forEach((c,i)=>{
      if(filter!=='Все техники' && filter!==c.type) return;
      const card=document.createElement('article');
      card.style.setProperty('--tone',c.tone);
      card.innerHTML='<div class="meta">'+c.type+' · '+c.duration+' мин</div><h2>'+c.title+'</h2><p>'+c.detail+'</p><p class="meta">Ближайший сеанс: '+c.slots[0][0]+'</p><p class="price">'+rub(c.price)+' / чел.</p><button class="primary">Выбрать сеанс</button>';
      card.querySelector('button').onclick=()=>{current=i;slot=0;count=1;booking()};
      grid.append(card);
    });
  }
  tech.onchange=()=>{filter=tech.value;cards()};
  cards();
}
function booking(){
  const c=courses[current];
  show('<button id="back">← К занятиям</button><h1>'+c.title+'</h1><p>'+c.type+' · '+c.duration+' минут · '+rub(c.price)+' за человека</p><p>'+c.detail+'</p><div class="panel"><label for="slot">Сеанс · местное время</label><select id="slot"></select><label for="count">Количество участников</label><select id="count"></select><p class="price" aria-live="polite" id="total"></p><button class="primary" id="confirm">Оформить учебную заявку</button></div>');
  const select=main.querySelector('#slot'), people=main.querySelector('#count');
  c.slots.forEach(([label,left],i)=>{const o=new Option(label+(left?' · свободно: '+left:' · мест нет'),i);o.disabled=!left;select.add(o)});
  select.value=slot;
  function total(){main.querySelector('#total').textContent='Итого '+rub(c.price*count)+' ('+count+' × '+rub(c.price)+')'}
  function capacity(){people.innerHTML='';for(let n=1;n<=c.slots[slot][1];n++) people.add(new Option(n,n));people.value=count;total()}
  select.onchange=()=>{slot=Number(select.value);count=Math.min(count,c.slots[slot][1]);capacity()};
  people.onchange=()=>{count=Number(people.value);total()};
  main.querySelector('#back').onclick=catalog;
  main.querySelector('#confirm').onclick=receipt;
  capacity();
}
function receipt(){
  const c=courses[current];
  show('<div class="badge">Учебная заявка</div><h1>Заявка оформлена</h1><div class="panel"><h2>'+c.title+'</h2><p>'+c.slots[slot][0]+' · Новосибирск</p><p>Участников: '+count+'</p><p class="price">Итого '+rub(c.price*count)+'</p><p>Это демонстрация. Места в мастерской не бронируются.</p><button class="primary">Вернуться к занятиям</button></div>');
  main.querySelector('button').onclick=catalog;
}
catalog();