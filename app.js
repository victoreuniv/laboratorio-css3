const defaults = new Map();
const targets = {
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
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
}

function editorFor(button) {
  return button.closest('.experiment').querySelector('[data-code]');
}

function previewFor(id) {
  const card = document.querySelector(`[data-experiment="${id === 'color' ? '01' : id === 'radius' ? '02' : id === 'transform' ? '03' : id === 'transition' ? '04' : id === 'animation' ? '05' : '06'}"]`);
  return card.querySelector(targets[id]);
}

document.querySelectorAll('[data-code]').forEach((editor) => {
  defaults.set(editor, editor.value);
  const target = previewFor(editor.dataset.target);
  target.style.cssText = editor.value;
});

document.querySelectorAll('.apply-button').forEach((button) => {
  button.addEventListener('click', () => {
    const editor = editorFor(button);
    const target = previewFor(editor.dataset.target);
    target.style.cssText = editor.value;
    announce('Cambios aplicados a la muestra.');
  });
});

document.querySelectorAll('.reset-button').forEach((button) => {
  button.addEventListener('click', () => {
    const editor = editorFor(button);
    editor.value = defaults.get(editor);
    previewFor(editor.dataset.target).style.cssText = editor.value;
    announce('Muestra restaurada a su estado inicial.');
  });
});

document.querySelectorAll('.copy-button').forEach((button) => {
  button.addEventListener('click', async () => {
    const editor = editorFor(button);
    try {
      await navigator.clipboard.writeText(editor.value);
      announce('CSS copiado al portapapeles.');
    } catch {
      editor.focus();
      editor.select();
      const copied = document.execCommand('copy');
      announce(copied ? 'CSS copiado al portapapeles.' : 'Selecciona el código para copiarlo.');
    }
  });
});

const motionButton = document.querySelector('.motion-button');
const planet = document.querySelector('.animation-planet');
motionButton.addEventListener('click', () => {
  const paused = motionButton.getAttribute('aria-pressed') !== 'true';
  motionButton.setAttribute('aria-pressed', String(paused));
  planet.style.animationPlayState = paused ? 'paused' : 'running';
  motionButton.querySelector('span').textContent = paused ? 'Reanudar animación' : 'Pausar animación';
  motionButton.firstChild.textContent = paused ? '▶ ' : 'Ⅱ ';
});
