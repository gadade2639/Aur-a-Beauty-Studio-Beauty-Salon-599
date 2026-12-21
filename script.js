'use strict';
// Replace these only with verified, client-approved details. No fake phone number is used.
const business = { whatsapp: '', phone: '', instagram: '', maps: '' };
const $ = (s) => document.querySelector(s);
const menu = $('.menu'), nav = $('#nav-links');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');nav.classList.add('open');}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.matchMedia('(min-width:721px)').addEventListener('change',closeMenu);
const select=$('#service-choice');
document.querySelectorAll('.service-book').forEach(b=>b.addEventListener('click',()=>{select.value=b.dataset.service;location.hash='contact';select.focus({preventScroll:true});}));
$('#enquiry').addEventListener('submit',e=>{e.preventDefault();const message=`Hello! I would like to enquire about ${select.value} at Auréa Beauty Studio.${business.whatsapp?'':' (StarnyX website demo only.)'}`;const number=business.whatsapp.replace(/\D/g,'');window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');});
const notice=$('#notice');function showNotice(title,message){$('#notice-title').textContent=title;$('#notice-text').textContent=message;notice.showModal();}
$('#call').addEventListener('click',()=>{if(business.phone)location.href=`tel:${business.phone}`;else showNotice('Call studio','This is a sample website. A verified salon phone number will be connected for a real client.');});
$('#instagram').addEventListener('click',()=>{if(business.instagram)window.open(business.instagram,'_blank','noopener,noreferrer');else showNotice('Instagram','A real salon’s Instagram profile can be connected here. No fictional profile is linked in this demo.');});
if(business.maps)$('#maps').href=business.maps;if(business.whatsapp)$('#demo-note').textContent='Opens WhatsApp to send your enquiry to the studio.';
const viewer=$('#viewer');document.querySelectorAll('.gallery-tile').forEach(b=>b.addEventListener('click',()=>{$('#view-image').src=b.dataset.image;$('#view-image').alt=b.querySelector('img').alt;$('#view-caption').textContent=b.dataset.caption;viewer.showModal();}));
for(const d of [viewer,notice]){d.querySelector('.dialog-close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});}
$('.notice-ok').addEventListener('click',()=>notice.close());
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('main section').forEach(s=>io.observe(s));}
