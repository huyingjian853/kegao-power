const menu=document.querySelector('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('show'));
const hero=document.querySelector('.hero');
if(hero){
const slides=[['sky','科学检测 · 守护电力','专注电力检验检测、输变电工程服务与设备运行维护','services','了解业务'],['23','电力检验检测','从新建工程交接试验到在运设备预防性试验','testing','查看检测项目'],['24','设备运行维护','为变电站、风电出线间隔及高低压配电系统提供运维支持','maintenance','查看运维服务']];
let i=0;
const dots=[...document.querySelectorAll('.dots button')];
function show(n){i=(n+3)%3;const [pic,title,info,url,label]=slides[i];hero.querySelector('img').src=pic+'.webp';hero.querySelector('h1').textContent=title;hero.querySelector('p').textContent=info;const a=hero.querySelector('a');a.href=url+'.html';a.textContent=label;dots.forEach((d,j)=>{d.classList.toggle('active',i===j);d.setAttribute('aria-pressed',i===j)})}
dots.forEach((d,j)=>d.onclick=()=>show(j));document.querySelectorAll('.step').forEach((b,j)=>b.onclick=()=>show(i+j*2-1));
let start;hero.ontouchstart=e=>start=e.touches[0].clientX;hero.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)show(i-Math.sign(dx))};
}
