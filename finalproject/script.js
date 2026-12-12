document.addEventListener('DOMContentLoaded', ()=>{
 const root=document.getElementById('n7-frame');
 if(!root)return;
 const closeAll=()=>{
  root.querySelectorAll('.is-open').forEach(x=>x.classList.remove('is-open'));
  root.querySelectorAll('[aria-expanded="true"]').forEach(btn=>{
   btn.setAttribute('aria-expanded', 'false');
   btn.setAttribute('aria-label', 'Open menu');
   btn.classList.remove('is-active');
  });
 };
 root.querySelectorAll('[data-toggle]').forEach(btn=>btn.addEventListener('click',e=>{
  e.preventDefault();
  const target=root.querySelector('#'+CSS.escape(btn.dataset.toggle));
  if(!target)return;
  const open=target.classList.toggle('is-open');
  btn.classList.toggle('is-active',open);
  btn.setAttribute('aria-expanded', String (open));
  btn.setAttribute('aria-label', open? 'Close menu': 'Open menu');
 }));
 root.querySelectorAll('.n7-menu a,.n7-drawer a,.n7-overlay-links a').forEach(a=>a.addEventListener('click', closeAll));
 document.addEventListener('keydown',e=>{if(e.key==='Escape') closeAll()});
 document.addEventListener('click',e=>{if(!root.contains(e.target)) closeAll()});
});