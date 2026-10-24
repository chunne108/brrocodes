'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const clock = document.getElementById('utc-clock');
function updateClock() {clock.textContent = new Date().toLocaleTimeString('en-GB', {timeZone:'UTC',hour12:false}) + ' UTC';}
updateClock(); setInterval(updateClock, 1000);
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
const search = document.getElementById('service-search');
const cards = [...document.querySelectorAll('.service-card')];
search.addEventListener('input',()=>{const query=search.value.trim().toLowerCase();let count=0;cards.forEach(card=>{const match=card.textContent.toLowerCase().includes(query);card.hidden=!match;if(match)count++;});document.getElementById('result-count').textContent=count+' platform'+(count===1?'':'s');document.getElementById('no-results').hidden=count!==0;});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){nav.querySelectorAll('a').forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('section[id]').forEach(s=>observer.observe(s));}
