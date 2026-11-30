const defaults = new Map();
const experimentNumbers = {color:'01',radius:'02',transform:'03',transition:'04',animation:'05',responsive:'06'};
const previewSelectors = {color:'.color-orb',radius:'.radius-shape',transform:'.transform-shape',transition:'.hover-chip',animation:'.animation-planet',responsive:'.responsive-preview'};
const experimentNames = {color:'Color',radius:'Bordes',transform:'Transformar',transition:'Transiciones',animation:'Animación',responsive:'Grid'};
const toast = document.querySelector('.toast');
let toastTimer;

function announce(message){
  if(!toast)return;
  toast.textContent=message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer=window.setTimeout(()=>toast.classList.remove('show'),1900);
}
function editorFor(button){return button.closest('.experiment')?.querySelector('[data-code]')}
function previewFor(id){
  const number=experimentNumbers[id], selector=previewSelectors[id];
  if(!number||!selector)return null;
  return document.querySelector(`[data-experiment="${number}"] ${selector}`);
}

// Add an explicit, keyboard-accessible selector for all six experiment panels.
const grid=document.querySelector('.experiment-grid');
if(grid){
  const nav=document.createElement('nav');
  nav.className='experiment-nav';
  nav.setAttribute('aria-label','Seleccionar experimento CSS');
  nav.innerHTML='<span class="experiment-nav-label">IR A LA MUESTRA</span>'+Object.entries(experimentNumbers).map(([key,num])=>`<button type="button" class="experiment-nav-button" data-select-experiment="${num}" aria-label="Ir al experimento ${num}: ${experimentNames[key]}"><span>${num}</span>${experimentNames[key]}</button>`).join('');
  grid.before(nav);
  nav.addEventListener('click',(event)=>{
    const button=event.target.closest('[data-select-experiment]');
    if(!button)return;
    const card=document.querySelector(`[data-experiment="${button.dataset.selectExperiment}"]`);
    if(!card)return;
    document.querySelectorAll('.experiment.is-selected').forEach(item=>item.classList.remove('is-selected'));
    card.classList.add('is-selected');
    nav.querySelectorAll('.experiment-nav-button').forEach(item=>item.setAttribute('aria-current',String(item===button)));
    card.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
    const editor=card.querySelector('[data-code]');
    if(editor)window.setTimeout(()=>editor.focus({preventScroll:true}),250);
    announce(`Experimento ${button.dataset.selectExperiment}: edita el CSS y pulsa «Aplicar cambios».`);
  });
}

// Load the extra navigation and dark-theme surface styles, even on a cached Pages build.
if(!document.querySelector('[data-lab-extra-styles]')){
  const extraStyles=document.createElement('link');
  extraStyles.rel='stylesheet';
  extraStyles.href='./theme-fixes.css?v=20261130-2';
  extraStyles.dataset.labExtraStyles='true';
  document.head.append(extraStyles);
}

document.querySelectorAll('[data-code]').forEach(editor=>{
  defaults.set(editor,editor.value);
  const preview=previewFor(editor.dataset.target);
  if(preview)preview.style.cssText=editor.value;
});
document.querySelectorAll('.apply-button').forEach(button=>button.addEventListener('click',()=>{
  const editor=editorFor(button),preview=editor&&previewFor(editor.dataset.target);
  if(!editor||!preview)return;
  preview.style.cssText=editor.value;
  announce('Cambios aplicados a la muestra.');
}));
document.querySelectorAll('.reset-button').forEach(button=>button.addEventListener('click',()=>{
  const editor=editorFor(button);
  if(!editor)return;
  editor.value=defaults.get(editor)??'';
  const preview=previewFor(editor.dataset.target);
  if(preview)preview.style.cssText=editor.value;
  announce('Muestra restaurada a su estado inicial.');
}));
document.querySelectorAll('.copy-button').forEach(button=>button.addEventListener('click',async()=>{
  const editor=editorFor(button);
  if(!editor)return;
  try{await navigator.clipboard.writeText(editor.value);announce('CSS copiado al portapapeles.');}
  catch{editor.focus();editor.select();announce(document.execCommand('copy')?'CSS copiado al portapapeles.':'Selecciona el código para copiarlo.');}
}));

const themeButton=document.querySelector('.theme-toggle');
const root=document.documentElement;
const themeColor=document.querySelector('meta[name="theme-color"]');
const storageKey='css-de-campo-theme';
function applyTheme(theme){
  const dark=theme==='dark';
  root.dataset.theme=dark?'dark':'light';
  if(!themeButton)return;
  themeButton.setAttribute('aria-pressed',String(dark));
  themeButton.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');
  const icon=themeButton.querySelector('.theme-icon'),label=themeButton.querySelector('.theme-text'),state=themeButton.querySelector('.theme-state');
  if(icon)icon.textContent=dark?'☼':'☾';
  if(label)label.textContent=dark?'Modo claro':'Modo oscuro';
  if(state)state.textContent=dark?'ON':'OFF';
  if(themeColor)themeColor.content=dark?'#171d1a':'#f3f0e7';
}
let initialTheme='light';
try{initialTheme=localStorage.getItem(storageKey)==='dark'?'dark':'light';}catch{}
applyTheme(initialTheme);
themeButton?.addEventListener('click',()=>{
  const next=root.dataset.theme==='dark'?'light':'dark';
  applyTheme(next);
  try{localStorage.setItem(storageKey,next);}catch{}
  announce(next==='dark'?'Modo oscuro activado.':'Modo claro activado.');
});

const motionButton=document.querySelector('.motion-button'),planet=document.querySelector('.animation-planet');
motionButton?.addEventListener('click',()=>{
  if(!planet)return;
  const paused=motionButton.getAttribute('aria-pressed')!=='true';
  motionButton.setAttribute('aria-pressed',String(paused));
  planet.style.animationPlayState=paused?'paused':'running';
  const label=motionButton.querySelector('span');
  if(label)label.textContent=paused?'Reanudar animación':'Pausar animación';
  motionButton.firstChild.textContent=paused?'��� ':'Ⅱ ';
});
