const defaults = new Map();
const experimentNumbers = {
  color: '01',
  radius: '02',
  transform: '03',
  transition: '04',
  animation: '05',
  responsive: '06'
};
const previewSelectors = {
  color: '.color-orb',
  radius: '.radius-shape',
  transform: '.transform-shape',
  transition: '.hover-chip',
  animation: '.animation-planet',
  responsive: '.responsive-preview'
};
const toast = document.querySelector('.toast');
let toastTimer;

function announce(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1900);
}

function editorFor(button) {
  return button.closest('.experiment')?.querySelector('[data-code]');
}

function previewFor(id) {
  const number = experimentNumbers[id];
  const selector = previewSelectors[id];
  if (!number || !selector) return null;
  return document.querySelector(`[data-experiment="${number}"] ${selector}`);
}

// Apply the initial examples and keep their original code for the reset button.
document.querySelectorAll('[data-code]').forEach((editor) => {
  defaults.set(editor, editor.value);
  const preview = previewFor(editor.dataset.target);
  if (preview) preview.style.cssText = editor.value;
});

document.querySelectorAll('.apply-button').forEach((button) => {
  button.addEventListener('click', () => {
    const editor = editorFor(button);
    const preview = editor && previewFor(editor.dataset.target);
    if (!editor || !preview) return;
    preview.style.cssText = editor.value;
    announce('Cambios aplicados a la muestra.');
  });
});

document.querySelectorAll('.reset-button').forEach((button) => {
  button.addEventListener('click', () => {
    const editor = editorFor(button);
    if (!editor) return;
    editor.value = defaults.get(editor) ?? '';
    const preview = previewFor(editor.dataset.target);
    if (preview) preview.style.cssText = editor.value;
    announce('Muestra restaurada a su estado inicial.');
  });
});

document.querySelectorAll('.copy-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const editor = editorFor(button);
    if (!editor) return;
    try {
      await navigator.clipboard.writeText(editor.value);
      announce('CSS copiado al portapapeles.');
    } catch {
      editor.focus();
      editor.select();
      announce(document.execCommand('copy')
        ? 'CSS copiado al portapapeles.'
        : 'Selecciona el código para copiarlo.');
    }
  });
});

// Theme choice is saved locally; if storage is unavailable, the toggle still works.
const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');
const storageKey = 'css-de-campo-theme';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  root.dataset.theme = isDark ? 'dark' : 'light';
  if (!themeButton) return;
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  const icon = themeButton.querySelector('.theme-icon');
  const label = themeButton.querySelector('.theme-text');
  const state = themeButton.querySelector('.theme-state');
  if (icon) icon.textContent = isDark ? '☼' : '☾';
  if (label) label.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
  if (state) state.textContent = isDark ? 'ON' : 'OFF';
  if (themeColor) themeColor.setAttribute('content', isDark ? '#171d1a' : '#f3f0e7');
}

let initialTheme = 'light';
try {
  initialTheme = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
} catch {
  // Private browsing or restricted storage: default to light and keep the control usable.
}
applyTheme(initialTheme);

themeButton?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem(storageKey, nextTheme);
  } catch {
    // The current selection remains active until the page is reloaded.
  }
  announce(nextTheme === 'dark' ? 'Modo oscuro activado.' : 'Modo claro activado.');
});

const motionButton = document.querySelector('.motion-button');
const planet = document.querySelector('.animation-planet');
motionButton?.addEventListener('click', () => {
  if (!planet) return;
  const paused = motionButton.getAttribute('aria-pressed') !== 'true';
  motionButton.setAttribute('aria-pressed', String(paused));
  planet.style.animationPlayState = paused ? 'paused' : 'running';
  const label = motionButton.querySelector('span');
  if (label) label.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
  motionButton.firstChild.textContent = paused ? '▶ ' : 'Ⅱ ';
});
