(()=>{const C={neon:'#39d0ff',midnight:'#7c9cff',emerald:'#2fd58a',sunset:'#ff6b6b',aurora:'#c084fc',royal:'#a78bfa',graphite:'#a8a29e',cyan:'#39d0ff',orange:'#ff8a4c',green:'#4ade80',violet:'#a78bfa',gold:'#f5c451'};
const set=k=>{if(C[k]){document.body.style.setProperty('--c',C[k]);document.body.dataset.c=k}};
try{set(localStorage.getItem('toji-c'))}catch{}
addEventListener('click',e=>{const t=e.target.closest('[data-preset],[data-accent]');if(!t||t===document.body)return;const k=t.dataset.preset||t.dataset.accent;set(k);try{localStorage.setItem('toji-c',k)}catch{}})})();
