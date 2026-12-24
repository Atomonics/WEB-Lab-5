// Счётчик кликов
{
 const box=document.querySelector('#c1');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 let count=0;
buttons[0].onclick=()=>out.textContent=++count;
buttons[1].onclick=()=>out.textContent=count=0;
}
// Обратный отсчёт
{
 const box=document.querySelector('#c3');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 const input=box.querySelector('input');
let timer,end;
function show(s){out.textContent=[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')}
function tick(){
 const n=Math.ceil((end-Date.now())/1000);
 if(n<=0){clearInterval(timer);out.textContent='Время вышло'}else show(n)
}
buttons[0].onclick=()=>{
 if(!input.reportValidity())return;
 clearInterval(timer);end=Date.now()+input.value*1000;tick();timer=setInterval(tick,200)
};
buttons[1].onclick=()=>{clearInterval(timer);if(input.reportValidity())show(+input.value)};
}
// Модальное окно
{
 const box=document.querySelector('#c6');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 buttons[0].onclick=()=>box.querySelector('dialog').showModal();
}
// Вкладки
{
 const box=document.querySelector('#c8');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-selected',x===b));
 out.textContent=['Структура страницы','Оформление элементов','Обработка событий'][i]
});buttons[0].click();
}
// Уведомление
{
 const box=document.querySelector('#c12');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 let timer;
buttons[0].onclick=()=>{clearTimeout(timer);out.hidden=false;timer=setTimeout(()=>out.hidden=true,2500)};
}
// Выпадающее меню
{
 const box=document.querySelector('#c16');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 const menu=box.querySelector('div');
function toggle(open){menu.hidden=!open;buttons[0].setAttribute('aria-expanded',open)}
buttons[0].onclick=()=>toggle(menu.hidden);
document.addEventListener('click',e=>{if(e.target!==buttons[0])toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
}
// Оценка
{
 const box=document.querySelector('#c17');
 const buttons=box.querySelectorAll('button'),out=box.querySelector('output');
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach((x,j)=>x.style.color=j<=i?'#dd8200':'#aab5c2');
 out.textContent=(i+1)+' из 5'
});
}
