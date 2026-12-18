'use strict';
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const english = document.documentElement.lang === 'en';
const copy = english ? {
  openMenu:'Open menu', closeMenu:'Close menu', details:'View details for ',
  other:'Other model', undecided:'I haven’t decided yet', model:'model', models:'models', byBrand:' from ',
  featured:'Featured', viewAll:'View all', phone:'Enter a phone number with 10 to 15 digits.',
  required:'Please complete this field.', sending:'Sending…', received:'Thank you. We received your details.',
  failed:'We couldn’t confirm your submission. Your details are still in the form so you can try again.'
} : {
  openMenu:'Abrir menú', closeMenu:'Cerrar menú', details:'Ver detalles de ',
  other:'Otro modelo', undecided:'Aún no lo decido', model:'modelo', models:'modelos', byBrand:' de ',
  featured:'Destacados', viewAll:'Ver todos', phone:'Escribe un teléfono de 10 a 15 dígitos.',
  required:'Completa este campo.', sending:'Enviando…', received:'Gracias. Recibimos tus datos.',
  failed:'No pudimos confirmar el envío. Conservamos tus datos en el formulario para que puedas intentarlo de nuevo.'
};
const cars = [
  {id:'mazda', brand:'Mazda', name:'Mazda 3 Sedán', value:'Mazda 3', type:'Sedán', note:'Si haces traslados ejecutivos, pregunta por las versiones disponibles y compara el espacio para tus pasajeros con el que necesitas para equipaje.'},
  {id:'versa', brand:'Nissan', name:'Nissan Versa', value:'Nissan Versa 2026', type:'Sedán', year:2026, note:'Para viajes de plataforma y recorridos diarios en la ciudad. Consulta la versión de transmisión manual y las asistencias de manejo disponibles.', picture:'nissan-versa-2', alias:'Versa TM'},
  {id:'virtus', brand:'Volkswagen', name:'Volkswagen Virtus', type:'Sedán', note:'Una opción para traslados de pasajeros y viajes al aeropuerto. Pregunta por el espacio de la cajuela y la disponibilidad de la versión Trendline.', picture:'vw-virtus2', alias:'Virtus Trendline 2025'},
  {id:'mg-mg5', brand:'MG', name:'MG5', year:2025, type:'Sedán', note:'Si llevas pasajeros y equipaje, pregunta por la capacidad de la cajuela y las opciones de conectividad para tus recorridos.'},
  {id:'hundai-grand', brand:'Hyundai', name:'Hyundai Grand i10', year:2025, type:'Sedán', note:'Un sedán compacto para zonas de tráfico intenso. Consulta por la versión GL de transmisión manual.', alias:'Grand i10 SD GL TM'},
  {id:'mitzubishi-mirage-g4', brand:'Mitsubishi', name:'Mitsubishi Mirage G4', year:2025, type:'Sedán', note:'Para trayectos urbanos y paradas frecuentes. Pide a tu asesor que revise qué versión se adapta a tu actividad.'},
  {id:'chevrelot-aveo', brand:'Chevrolet', name:'Chevrolet Aveo HB', year:2026, type:'Hatchback', note:'Una carrocería compacta con portón trasero para combinar recorridos urbanos y entregas.'},
  {id:'chevrolet-onix', brand:'Chevrolet', name:'Chevrolet Onix', year:2026, type:'Sedán', note:'Una opción para quienes alternan entre viajes personales y de trabajo. Compara las versiones y la conectividad que ofrece cada una.'},
  {id:'mazda-2', brand:'Mazda', name:'Mazda 2 Sedán', year:2025, type:'Sedán', note:'Un sedán compacto para moverte en la ciudad. Consulta la disponibilidad de Mazda Connect y del motor Skyactiv-G.'},
  {id:'renault-intense', brand:'Renault', name:'Renault Intense TM', year:2025, type:'Compacto', note:'Consulta las características de la versión Intense con transmisión manual y sus opciones para recorridos urbanos.'},
  {id:'aveo', brand:'Chevrolet', name:'Chevrolet Aveo Sedán', year:2026, type:'Sedán', note:'Si usas el auto tanto para el trabajo como para tu familia, compara esta versión con el Aveo Hatchback.'}
];
const features = cars.slice(0,3);
const titleFor = car => car.name + (car.year ? ' ' + car.year : '');
const englishNotes = {
  mazda:'If you provide executive transportation, ask about the available trims and compare passenger space with your luggage needs.',
  versa:'For rideshare trips and daily city driving. Ask about the manual transmission version and available driver assistance features.',
  virtus:'An option for passenger transfers and airport trips. Ask about trunk space and availability of the Trendline trim.',
  'mg-mg5':'If you carry passengers and luggage, ask about trunk capacity and connectivity options for your trips.',
  'hundai-grand':'A compact sedan for heavy traffic. Ask about the GL manual transmission version.',
  'mitzubishi-mirage-g4':'For city trips and frequent stops. Ask your advisor which version best suits your work.',
  'chevrelot-aveo':'A compact hatchback that combines city driving and deliveries.',
  'chevrolet-onix':'An option for people who alternate between personal and work trips. Compare available trims and connectivity.',
  'mazda-2':'A compact sedan for getting around the city. Ask about the availability of Mazda Connect and the Skyactiv-G engine.',
  'renault-intense':'Ask about the Intense version with manual transmission and its options for city driving.',
  aveo:'If you use your car for both work and family, compare this version with the Aveo Hatchback.'
};
const englishTypes = {'Sedán':'Sedan', 'Hatchback':'Hatchback', 'Compacto':'Compact'};
const nameFor = car => english ? car.name.replace('Sedán','Sedan') : car.name;
const labelFor = car => nameFor(car) + (car.year ? ' ' + car.year : '');
const typeFor = car => english ? englishTypes[car.type] : car.type;
const noteFor = car => english ? englishNotes[car.id] : car.note;
const languageSwitch = one('[data-language]');
languageSwitch.addEventListener('click', () => {
  const target = new URL(languageSwitch.href);
  target.search = location.search;
  target.hash = location.hash;
  languageSwitch.href = target.href;
});
const header = one('.mast');
const menu = one('.menu');
const anchors = all('.mast nav a');
const sections = anchors.map(link => one(link.hash));
function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? copy.closeMenu : copy.openMenu);
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('expanded')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('expanded')) {setMenu(false);menu.focus();}
});
header.addEventListener('focusout',e => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
});
let activeIndex = -1;
function syncHeader(){
  header.classList.toggle('scrolled', window.scrollY > 24);
  let current = 0;
  sections.forEach((section,i) => { if (section.getBoundingClientRect().top <= window.innerHeight * .3) current = i; });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = sections.length - 1;
  if (activeIndex !== current){
    anchors.forEach((link,i) => {
      if(i === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    activeIndex = current;
  }
}
syncHeader();
window.addEventListener('scroll',syncHeader,{passive:true});
window.addEventListener('resize',()=>{if(window.innerWidth>980)setMenu(false); syncHeader();});
one('#year').textContent = new Date().getFullYear();

// Keep the model and the selected application in sync without timed transitions.
const slides = all('.slide');
const backdrops = slides.map(img => {
  const back = img.cloneNode();
  back.classList.replace('slide','extension');
  const road = back.cloneNode();
  road.classList.add('road');
  img.before(back,road);
  return [back,road];
});
const currentCar = one('#featured');
let active = 0;
function switchSlide(dir) {
  one('.scenery').classList.add('transitioning');
  active = (active + dir + features.length) % features.length;
  const car = features[active];
  slides.forEach((img,i) => {
    img.classList.toggle('shown',i === active);
    backdrops[i].forEach(layer=>layer.classList.toggle('shown',i === active));
  });
  one('#indice').textContent = String(active+1).padStart(2,'0');
  one('.rail span').style.transform = 'translateX(' + (active*100) + '%)';
  one('img',currentCar).src = 'media/brands/'+car.brand.toLowerCase()+'.svg';
  one('span',currentCar).textContent = labelFor(car);
  currentCar.setAttribute('aria-label',copy.details+labelFor(car));
}
one('#anterior').onclick = () => switchSlide(-1);
one('#siguiente').onclick = () => switchSlide(1);
currentCar.onclick = () => showDetail(features[active]);
one('.slide-bar').addEventListener('keydown',e => {
  if(['ArrowLeft','ArrowRight'].includes(e.key)) {e.preventDefault();switchSlide(e.key === 'ArrowRight' ? 1 : -1);}
});
let start;
one('.hero').addEventListener('touchstart',e => {start=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
one('.hero').addEventListener('touchend',e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.7) switchSlide(dx<0?1:-1);
  start=null;
},{passive:true});

// Inventory and links to the model-specific request.
const list = one('#catalog'), brandFilter = one('#marca'), expand = one('#expand'), modelSelect = one('#modelo');
let expanded = false;
[...new Set(cars.map(car=>car.brand))].sort().forEach(brand=>brandFilter.add(new Option(brand,brand)));
cars.forEach(car=>modelSelect.add(new Option(labelFor(car),car.value||titleFor(car))));
modelSelect.add(new Option(copy.other,'Otro'));
modelSelect.add(new Option(copy.undecided,'Por definir'));
function renderCars() {
  const selected = brandFilter.value;
  const results = selected ? cars.filter(car=>car.brand===selected) : expanded ? cars : features;
  list.replaceChildren();
  results.forEach(car => {
    const card = document.createElement('button');
    card.className='model';
    card.type='button';
    card.setAttribute('aria-label',copy.details+labelFor(car));
    const front = features.includes(car);
    card.innerHTML = '<span class="carart"><img loading="lazy" alt="" class="'+ (front?'front':'') +'" src="media/cars/'+car.id+'.webp"></span><span class="info"><span><small>'+typeFor(car)+(car.year?' · '+car.year:'')+'</small><strong>'+nameFor(car)+'</strong></span><span class="plus"><svg class="i"><use href="#add"/></svg></span></span>';
    card.onclick = () => showDetail(car);
    list.append(card);
  });
  one('#result').textContent=results.length+' '+(results.length===1?copy.model:copy.models)+(selected?copy.byBrand+selected:'');
  one('span',expand).textContent = !selected && expanded ? copy.featured : copy.viewAll;
  expand.setAttribute('aria-expanded', String(!selected && expanded));
  all('[data-brand]').forEach(button=>button.setAttribute('aria-pressed', String(selected === button.dataset.brand)));
}
brandFilter.onchange = () => {expanded=true;renderCars();};
expand.onclick = () => { expanded = brandFilter.value ? true : !expanded; brandFilter.value='';renderCars(); };
function showBrand(name) {
  brandFilter.value=name;
  expanded=true;
  renderCars();
  if(location.hash !== '#modelos') location.hash='modelos';
  else one('#modelos').scrollIntoView();
}
all('[data-brand]').forEach(b=>b.onclick=()=>showBrand(b.dataset.brand));
renderCars();

const details = one('#detalle'), application = one('#solicitud'), contact = one('#contacto');
function openDialog(dlg) {
  const previous=one('dialog[open]');
  if (previous) previous.close();
  dlg.showModal();
  dlg.scrollTop=0;
}
all('dialog').forEach(dlg=>{
  one('.dismiss, [data-close]',dlg).onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{
    const box=dlg.getBoundingClientRect();
    if(e.target===dlg && (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom)) dlg.close();
  });
});
function showDetail(car){
  const img=one('#car-image');
  img.src='media/cars/'+(car.picture||car.id)+'.webp';
  img.alt=nameFor(car);
  img.classList.toggle('full-car',!features.includes(car) && car.id!=='aveo');
  one('#car-title').textContent=labelFor(car);
  one('#car-type').textContent=typeFor(car);
  one('#car-copy').textContent=noteFor(car);
  one('#car-apply').onclick=()=>applyFor(car);
  openDialog(details);
}
function applyFor(car) {
  modelSelect.value=car ? car.value||titleFor(car) : 'Otro';
  openDialog(application);
}
all('[data-apply]').forEach(b=>b.onclick=()=>applyFor(features[active]));
one('[data-other]').onclick=()=>applyFor(null);
all('[data-contact]').forEach(b=>b.onclick=()=>openDialog(contact));

// Keep the two existing Formspree destinations and only acknowledge confirmed delivery.
all('[data-phone]').forEach(field=>{
  field.addEventListener('input',()=>{
    const phone=field.value.trim();
    const valid=/^\+?[0-9 ()-]+$/.test(phone) && /^\d{10,15}$/.test(phone.replace(/\D/g,''));
    field.setCustomValidity(((!phone && !field.required) || valid) ? '' : copy.phone);
  });
});
all('form').forEach(form => {
  const button = one('[type=submit]',form);
  const initialLabel=button.textContent;
  const error=one('.error',form);
  all('input[type=text][required],textarea[required]',form).forEach(field=>{
    field.addEventListener('input',()=>field.setCustomValidity(field.value && !field.value.trim()?copy.required:''));
  });
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(button.disabled || !form.reportValidity())return;
    const dlg = form.closest('dialog');
    button.disabled=true;
    error.textContent='';
    button.textContent=copy.sending;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'},signal:controller.signal});
      if(!response.ok) throw new Error('form_error');
      form.reset();
      if(dlg.open) openDialog(one('#gracias'));
      else {
        const note = document.createElement('p');
        note.className='notification';
        note.setAttribute('role','status');
        note.textContent=copy.received;
        document.body.append(note);
        setTimeout(()=>note.remove(),5500);
      }
    }catch{
      error.textContent=copy.failed;
    }finally{
      clearTimeout(timer);
      button.disabled=false;
      button.textContent=initialLabel;
    }
  });
});

// Honor links from the previous model selector.
const params=new URLSearchParams(location.search);
const normalized = text => (text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const brandKey = normalized(params.get('marca'));
const modelKey = normalized(params.get('modelo'));
const matched = cars.filter(c=>!brandKey || normalized(c.brand)===(brandKey==='vw'?'volkswagen':brandKey));
if(brandKey && matched.length)showBrand(matched[0].brand);
else if(location.hash==='#catalogo'){expanded=true;renderCars();one('#modelos').scrollIntoView();}
if(modelKey){
  const chosen=matched.find(c=>[titleFor(c),c.name,c.alias,c.value,labelFor(c),nameFor(c),c.name.replace(c.brand+' ',''),titleFor(c).replace(c.brand+' ',''),nameFor(c).replace(c.brand+' ',''),labelFor(c).replace(c.brand+' ','')].some(v=>normalized(v)===modelKey));
  if(chosen)showDetail(chosen);
}
if (location.hash==='#contacto') openDialog(contact);
if (location.hash==='#solicitud') applyFor(features[active]);
