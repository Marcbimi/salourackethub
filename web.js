(()=>{const guion=document.currentScript&&document.currentScript.src,$=s=>document.querySelectorAll(s),id=x=>document.getElementById(x);
const nav=id('menu'),bu=document.querySelector('.burger'),dds=[...$('.dd')];
const cierra=x=>dds.forEach(d=>{if(d!==x){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded',false)}});
bu.onclick=()=>{cierra();bu.setAttribute('aria-expanded',nav.classList.toggle('open'))};
dds.forEach(d=>{const b=d.querySelector('button');b.onclick=()=>{cierra(d);if(d.classList.contains('idi')){nav.classList.remove('open');bu.setAttribute('aria-expanded',false)}b.setAttribute('aria-expanded',d.classList.toggle('open'))}});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))cierra()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const a=dds.find(d=>d.classList.contains('open'));cierra();if(a)a.querySelector('button').focus();else if(nav.classList.contains('open')){nav.classList.remove('open');bu.setAttribute('aria-expanded',false);bu.focus()}}});
// Frase de la portada
if(id('frase')){const {f:[t,...o],w,m}=JSON.parse(id('frase').textContent),p=id('pick'),q=id('qa');
p.innerHTML=t.replace(/\{(\d)\}/g,(_,n)=>`<select data-n="${n-1}">${o[n-1].map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select>`);
const s=[...p.querySelectorAll('select')],up=()=>{const v=[];s.forEach(e=>{v[e.dataset.n]=e.selectedOptions[0].text;0});q.href=`https://wa.me/${w}?text=`+encodeURIComponent(m.replace('{x}',()=>t.replace(/\{(\d)\}/g,(_,n)=>v[n-1])))};p.onchange=up;up()}
// Desplegables propios; el <select> sigue guardando el valor
$('#pick select,form select').forEach((s,k)=>{const d=document.createElement('span'),b=document.createElement('button'),u=document.createElement('ul'),o=[...s.options],lb=s.closest('label'),n=lb?lb.firstChild.data.trim():'';let i=s.selectedIndex;
d.className='sel';b.type='button';u.id='ls'+k;b.setAttribute('role','combobox');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-controls',u.id);u.setAttribute('role','listbox');
o.forEach((x,j)=>{const l=document.createElement('li');l.id=u.id+'-'+j;l.setAttribute('role','option');l.textContent=x.text;l.onclick=e=>{e.preventDefault();e.stopPropagation();s.selectedIndex=j;s.dispatchEvent(new Event('change',{bubbles:true}));pinta();abre(false);b.focus()};l.onmouseenter=()=>{i=j;marca()};u.append(l)});
const marca=()=>{[...u.children].forEach((l,j)=>l.classList.toggle('on',j===i));b.setAttribute('aria-activedescendant',u.id+'-'+i)},pinta=()=>{i=s.selectedIndex;b.textContent=o[i].text;b.setAttribute('aria-label',(n?n+': ':'')+o[i].text);[...u.children].forEach((l,j)=>l.setAttribute('aria-selected',j===i));marca()},
abre=v=>{if(v)document.querySelectorAll('.sel.ab').forEach(x=>x!==d&&x._c());d.classList.toggle('ab',v);b.setAttribute('aria-expanded',v);if(v){i=s.selectedIndex;marca();u.style.left='0';const r=u.getBoundingClientRect(),m=document.documentElement.clientWidth-12-r.right;if(m<0)u.style.left=m+'px'}};
d._c=()=>abre(false);b.onclick=e=>{e.preventDefault();abre(!d.classList.contains('ab'))};
b.onkeydown=e=>{const ab=d.classList.contains('ab'),t=e.key;if(t==='ArrowDown'||t==='ArrowUp'){e.preventDefault();if(!ab)return abre(true);i=Math.max(0,Math.min(o.length-1,i+(t==='ArrowDown'?1:-1)));marca()}else if(ab&&(t==='Enter'||t===' ')){e.preventDefault();u.children[i].click()}else if(ab&&t==='Escape'){e.stopPropagation();abre(false)}else if(t==='Tab')abre(false)};
s.before(d);d.append(b,u);s.hidden=true;pinta();abre(false)});
document.addEventListener('click',e=>{const d=e.target.closest('.sel');$('.sel.ab').forEach(x=>x!==d&&x._c())});
// Formularios: componen el mensaje y abren WhatsApp, sin guardar nada
$('form[data-intro]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const l=[f.dataset.intro,''];f.querySelectorAll('label').forEach(x=>{const c=x.querySelector('input,select,textarea'),v=(c.selectedOptions?c.selectedOptions[0].text:c.value).trim();if(v)l.push(x.firstChild.data.trim()+(/\?$/.test(x.firstChild.data.trim())?' ':': ')+v)});if(f.dataset.fin)l.push('',f.dataset.fin);
const u=f.action.split('?')[0]+'?text='+encodeURIComponent(l.join('\n'));if(!window.open(u,'_blank','noopener'))f.dataset.enlace=u}));
// Últimos productos de Shopify
if(id('shop')){const {d,a,l}=JSON.parse(id('shop').textContent),g=id('productos');
fetch(a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'{products(first:8,sortKey:CREATED_AT,reverse:true){nodes{title handle featuredImage{url(transform:{maxWidth:600})}priceRange{minVariantPrice{amount currencyCode}}}}}'})}).then(r=>r.json()).then(r=>{const n=r.data.products.nodes;if(!n.length)return;
n.forEach(x=>{const c=document.createElement('a'),h=document.createElement('h3'),p=document.createElement('span'),v=x.priceRange.minVariantPrice;c.href=`https://${d}/products/${x.handle}`;if(x.featuredImage){const i=new Image;i.src=x.featuredImage.url;i.alt='';i.loading='lazy';c.append(i)}h.textContent=x.title;p.textContent=new Intl.NumberFormat(l,{style:'currency',currency:v.currencyCode}).format(v.amount);c.append(h,p);g.append(c)});g.hidden=false}).catch(()=>{})}
// Carteles de torneos: se amplían sin salir de la página
$('.cartel').forEach(a=>a.addEventListener('click',e=>{if(!window.HTMLDialogElement||e.ctrlKey||e.metaKey)return;e.preventDefault();const d=document.createElement('dialog'),i=new Image;d.className='ampliado';d.setAttribute('aria-label',a.getAttribute('aria-label'));i.src=a.href;i.alt=a.firstChild.alt;const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Esc');d.append(i,b);document.body.append(d);d.addEventListener('click',()=>d.close());d.addEventListener('close',()=>{d.remove();a.focus()});d.showModal()}));
// Calendario: filtros por deporte y por club
$('.filtros').forEach(f=>{f.hidden=false;let d='';const s=f.querySelector('select'),bs=[...f.querySelectorAll('button[data-f]')],go=()=>{let n=0;$('.agenda li').forEach(l=>{const v=(!d||l.dataset.d===d||l.dataset.d==='ambos')&&(!s.value||l.dataset.q===s.value);l.hidden=!v;n+=v});$('.mes').forEach(m=>m.hidden=!m.querySelector('li:not([hidden])'));$('.nada').forEach(x=>x.hidden=n>0)};
bs.forEach(b=>b.addEventListener('click',()=>{d=b.dataset.f;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));go()}));s.addEventListener('change',go)});
// Pantalla propia cuando no hay internet
if('serviceWorker' in navigator&&window.isSecureContext&&guion)navigator.serviceWorker.register(new URL('sw.js',guion)).catch(()=>{});
})();
