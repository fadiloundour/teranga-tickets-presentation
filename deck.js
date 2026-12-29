/* Teranga Tickets · présentation · un concept Metta Labs, conçu et réalisé par Metta Labs
   Clavier : flèches, espace, Page haut/bas · F plein écran · S sommaire · Échap fermer
   Lien direct vers une slide : #6 ou #annonce */
(()=>{'use strict';
const $=s=>document.querySelector(s),S=[...document.querySelectorAll('section')],R=document.documentElement;
const doux=matchMedia('(prefers-reduced-motion:reduce)').matches;let n=-1,cible=-1,vt=null,compte=0;
$('#tot').textContent=S.length;
/* vidéos parlantes : bouton de lecture, et son dès que le navigateur l'autorise */
S.forEach(s=>s.querySelectorAll('video[data-son]').forEach(v=>{const b=document.createElement('button');b.className='jouer';b.setAttribute('aria-label','Lire la vidéo avec le son');b.innerHTML='<span><svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg>Lire avec le son</span>';
  const p=v.parentElement;p.append(b);p.classList.add('arret');p.style.position=p.style.position||'';b.onclick=e=>{e.stopPropagation();v.muted=false;v.play();};
  v.onclick=()=>v.paused?v.play():v.pause();v.onplay=()=>p.classList.remove('arret');v.onpause=()=>p.classList.add('arret');v.onended=()=>{p.classList.add('arret');};}));
/* vidéo qui attend la fin du texte, avec une lueur tirée de l'image */
let attente=0,lueur=0;
function apres(s,v){clearTimeout(attente);v.preload='auto';v.currentTime=0;attente=setTimeout(()=>{if(S[n]!==s)return;s.classList.add('vu');v.play().catch(()=>{});const c=s.querySelector('.halo');if(c&&!doux){const x=c.getContext('2d');clearInterval(lueur);const f=()=>{try{x.drawImage(v,0,0,c.width,c.height);}catch(e){}};f();lueur=setInterval(f,120);}},doux?1500:+v.dataset.delai);}
const lire=s=>s.querySelectorAll('video').forEach(v=>{if(v.dataset.delai)return apres(s,v);v.preload='auto';if(!('son' in v.dataset)){v.muted=true;}if(v.ended||'son' in v.dataset)v.currentTime=0;v.play().catch(()=>{});});
const taire=s=>{clearTimeout(attente);clearInterval(lueur);s.querySelectorAll('video').forEach(v=>v.pause());};
/* chiffres qui montent */
function chiffres(s){const id=++compte;s.querySelectorAll('[data-n]').forEach(e=>{const N=+e.dataset.n,F=x=>x.toLocaleString('fr-FR').replace(/\u202f/g,'\u00a0');if(doux||N<11){e.textContent=F(N);return;}const t0=performance.now()+350;const f=t=>{if(id!==compte){e.textContent=F(N);return;}const p=Math.min(1,Math.max(0,(t-t0)/1300)),q=1-Math.pow(1-p,4);e.textContent=F(Math.round(N*q));if(p<1)requestAnimationFrame(f);};e.textContent='0';requestAnimationFrame(f);});}
/* étapes calées sur la vidéo du téléphone */
document.querySelectorAll('[data-suit]').forEach(l=>{const v=document.getElementById(l.dataset.suit),L=[...l.children];const f=()=>{if(!v.closest('section').classList.contains('on'))return;const p=v.duration?v.currentTime/v.duration:0;let k=0;L.forEach((x,i)=>{if(p>=+x.dataset.a)k=i;});L.forEach((x,i)=>x.classList.toggle('ici',i===k));};v.addEventListener('timeupdate',f);v.addEventListener('playing',f);L[0].classList.add('ici');});
function pose(k,ret){const old=S[n];if(old){old.classList.remove('on','retour','vu');taire(old);}n=k;const s=S[n];s.classList.add('on');s.classList.toggle('retour',ret);s.scrollTop=0;
  $('#num').textContent=n+1;$('#led i').style.transform='scaleX('+(n+1)/S.length+')';$('#prec').disabled=!n;$('#suiv').disabled=n===S.length-1;document.title=(n?s.dataset.t+' · ':'')+'Teranga Tickets';chiffres(s);}
function va(k,direct){k=Math.max(0,Math.min(S.length-1,k));if(k===cible)return;const ret=k<cible;cible=k;R.classList.toggle('retour',ret);if(vt)try{vt.skipTransition();}catch(e){}
  const fin=()=>{if(k!==cible)return;lire(S[k]);const x=S[k+1];if(x)x.querySelectorAll('video').forEach(v=>{if(!('son' in v.dataset))v.preload='auto';});};
  const h='#'+(k+1);if(location.hash!==h)try{history[direct?'replaceState':'pushState'](null,'',h);}catch(e){}
  if(!document.startViewTransition||doux||direct||document.hidden){pose(k,ret);fin();return;}
  const v=vt=document.startViewTransition(()=>pose(k,ret));v.ready.catch(()=>{});v.updateCallbackDone.then(fin).catch(()=>{});v.finished.catch(()=>{}).finally(()=>{if(vt===v)vt=null;});}
const lit=()=>{const h=decodeURIComponent(location.hash.replace(/^#\/?/,''));if(/^\d+$/.test(h))return Math.min(S.length,Math.max(1,+h))-1;const i=S.findIndex(s=>s.id===h);return i<0?0:i;};
/* sommaire */
const som=$('#som'),ol=som.querySelector('ol');S.forEach((s,i)=>{const li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('button'),no=document.createElement('i');a.href='#'+(i+1);no.textContent=i+1;a.append(no,s.dataset.t);a.onclick=e=>{e.preventDefault();ferme();va(i);};b.textContent='Copier le lien';b.onclick=async()=>{const u=location.href.split('#')[0]+'#'+(i+1);try{await navigator.clipboard.writeText(u);dit('Lien de la slide '+(i+1)+' copié');}catch(e){dit(u);}};li.append(a,b);ol.append(li);});
const ouvre=()=>{ol.querySelectorAll('a').forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));som.hidden=false;$('#menu').setAttribute('aria-expanded','true');taire(S[n]);ol.querySelectorAll('a')[n].focus();},ferme=()=>{if(som.hidden)return;som.hidden=true;$('#menu').setAttribute('aria-expanded','false');{const w=S[n].querySelector('video[data-delai]');if(w&&!S[n].classList.contains('vu'))apres(S[n],w);}S[n].querySelectorAll('video:not([data-son])').forEach(v=>v.play().catch(()=>{}));};
let td=0;const dit=t=>{const d=$('#dit');d.textContent=t;d.classList.add('on');clearTimeout(td);td=setTimeout(()=>d.classList.remove('on'),2200);};
const plein=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(R.requestFullscreen)R.requestFullscreen().catch(()=>dit('Plein écran refusé par le navigateur'));};
$('#prec').onclick=()=>va(cible-1);$('#suiv').onclick=()=>va(cible+1);$('#menu').onclick=()=>som.hidden?ouvre():ferme();$('#plein').onclick=plein;if(!R.requestFullscreen)$('#plein').hidden=true;
som.onclick=e=>{if(e.target===som)ferme();};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key;if(k==='Escape')return ferme();if(k==='s'||k==='S')return som.hidden?ouvre():ferme();if(!som.hidden)return;
  const b=e.target.closest&&e.target.closest('button,a');if(b&&(k===' '||k==='Enter'))return;
  if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k)){e.preventDefault();va(cible+1);}else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();va(cible-1);}else if(k==='Home')va(0);else if(k==='End')va(S.length-1);else if(k==='f'||k==='F')plein();});
/* doigt : glisser à gauche ou à droite */
let x0=0,y0=0,t0=0;const D=$('#deck');D.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();},{passive:true});D.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(dy)&&Date.now()-t0<900)va(cible+(dx<0?1:-1));},{passive:true});
/* souris immobile : la barre s'efface */
let tc=0;const bouge=()=>{document.body.classList.remove('calme');clearTimeout(tc);if(matchMedia('(hover:hover)').matches)tc=setTimeout(()=>document.body.classList.add('calme'),3500);};['pointermove','pointerdown','focusin'].forEach(x=>addEventListener(x,bouge));bouge();
addEventListener('hashchange',()=>va(lit()));addEventListener('popstate',()=>va(lit()));va(lit(),true);
})();
