const defaults = new Map();
const targets = {color:'.color-orb',radius:'.radius-shape',transform:'.transform-shape',transition:'.hover-chip',animation:'.animation-planet',responsive:'.responsive-preview'};
const toast = document.querySelector('.toast');
let toastTimer;
function announce(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1900)}
function editorFor(button){return button.closest('.experiment').querySelector('[data-code]')}
function previewFor(id){const card=document.querySelector(`[data-experiment="${({color:'01',radius:'02',transform:'03',transition:'04',animation:'05',responsive:'06'})[id]}"]`);return card.querySelector(targets[id])}

document.querySelectorAll('[data-code]').forEach((editor)=>{defaults.set(editor,editor.value);previewFor(editor.dataset.target).style.cssText=editor.value});
document.querySelectorAll('.apply-button').forEach((button)=>button.addEventListener('click',()=>{const editor=editorFor(button);previewFor(editor.dataset.target).style.cssText=editor.value;announce('Cambios aplicados a la muestra.')}));
document.querySelectorAll('.reset-button').forEach((button)=>button.addEventListener('click',()=>{const editor=editorFor(button);editor.value=defaults.get(editor);previewFor(editor.dataset.target).style.cssText=editor.value;announce('Muestra restaurada a su estado inicial.')}));
document.querySelectorAll('.copy-button').forEach((button)=>button.addEventListener('click',async()=>{const editor=editorFor(button);try{await navigator.clipboard.writeText(editor.value);announce('CSS copiado al portapapeles.')}catch{editor.focus();editor.select();announce(document.execCommand('copy')?'CSS copiado al portapapeles.':'Selecciona el código para copiarlo.')}}));

const themeButton=document.querySelector('.theme-toggle');
const themeRoot=document.documentElement;
function applyTheme(theme){const dark=theme==='dark';themeRoot.dataset.theme=dark?'dark':'light';themeButton.setAttribute('aria-pressed',String(dark));themeButton.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');themeButton.querySelector('.theme-icon').textContent=dark?'☼':'☾';themeButton.querySelector('.theme-text').textContent=dark?'Modo claro':'Modo oscuro';themeButton.querySelector('.theme-state').textContent=dark?'ON':'OFF';document.querySelector('meta[name="theme-color"]').content=dark?'#171d1a':'#f3f0e7'}
let savedTheme='light';try{savedTheme=localStorage.getItem('css-de-campo-theme')||'light'}catch{}applyTheme(savedTheme);
themeButton.addEventListener('click',()=>{const theme=themeRoot.dataset.theme==='dark'?'light':'dark';applyTheme(theme);try{localStorage.setItem('css-de-campo-theme',theme)}catch{}announce(theme==='dark'?'Modo oscuro activado.':'Modo claro activado.')});

const motionButton=document.querySelector('.motion-button');
const planet=document.querySelector('.animation-planet');
motionButton.addEventListener('click',()=>{const paused=motionButton.getAttribute('aria-pressed')!=='true';motionButton.setAttribute('aria-pressed',String(paused));planet.style.animationPlayState=paused?'paused':'running';motionButton.querySelector('span').textContent=paused?'Reanudar animación':'Pausar animación';motionButton.firstChild.textContent=paused?'▶ ':'Ⅱ '});
