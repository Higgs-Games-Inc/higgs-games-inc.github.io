// The file check: works out the file's SHA-256 on the visitor's own computer and compares it with the published one.
{
  for (const box of document.querySelectorAll('.drop')) {
    const out = box.querySelector('output'), input = box.querySelector('input');
    const say = (text, kind = '') => { out.textContent = text; out.className = kind; };
    const check = async file => {
      if (!file) return;
      if (!file.name.toLowerCase().endsWith(box.dataset.kind)) return say(`${file.name} ${box.dataset.wrong}`, 'bad');
      say('Checking…');
      try {
        const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('');
        if (sum === box.dataset.sha256) say(box.dataset.good, 'good'); else say(box.dataset.bad, 'bad');
      } catch { say('This browser could not read the file. Try Chrome or Edge.', 'bad'); }
    };
    input.addEventListener('change', () => check(input.files[0]));
    for (const e of ['dragenter', 'dragover']) box.addEventListener(e, v => { v.preventDefault(); box.classList.add('over'); });
    for (const e of ['dragleave', 'drop']) box.addEventListener(e, v => { v.preventDefault(); box.classList.remove('over'); });
    box.addEventListener('drop', v => check(v.dataTransfer.files[0]));
  }
  for (const part of document.querySelectorAll('.shots')) {
    const reel = part.querySelector('.reel');
    for (const b of part.querySelectorAll('button')) b.addEventListener('click', () => reel.scrollBy({ left: b.dataset.by * (reel.firstElementChild.offsetWidth + 14), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  }
}
