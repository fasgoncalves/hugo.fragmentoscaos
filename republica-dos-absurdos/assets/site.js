'use strict';
const root=document.documentElement, toggle=document.getElementById('theme');
try{const saved=localStorage.getItem('rda-theme');if(saved==='dark'||saved==='light')root.dataset.theme=saved;else if(matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';}catch{}
function syncTheme(){toggle.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));}
syncTheme();toggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('rda-theme',root.dataset.theme);}catch{}syncTheme();});
const input=document.getElementById('search'), items=[...document.querySelectorAll('.searchable')];
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(){const words=normal(input.value.trim()).split(/\s+/).filter(Boolean);let n=0;for(const item of items){const hay=normal(item.textContent+' '+(item.dataset.search||''));item.hidden=!words.every(w=>hay.includes(w));if(!item.hidden)n++;}document.getElementById('result').textContent=words.length?`${n} resultado${n===1?'':'s'} no catálogo`:'';for(const [id,empty] of [['published','empty-published'],['planned','empty-planned']])document.getElementById(empty).hidden=!!document.querySelector(`#${id} .searchable:not([hidden])`);}
input.addEventListener('input',filter);
