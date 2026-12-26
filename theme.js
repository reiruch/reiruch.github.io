// Suara klik + daftar chapter/lagu untuk komik.html dan cover.html
(()=>{const s=new Audio('Klik.mp3');s.volume=.5;
document.addEventListener('click',e=>{if(e.target.closest('a,button'))s.cloneNode().play().catch(()=>{})});
const L=document.getElementById('list'),I=window.ITEMS;if(!L||!I)return;
L.innerHTML=I.map((x,i)=>{const h=`<span class="n">${window.ICON||i+1}</span><div><h3>${x.t}</h3><small>${x.s||''}</small></div>`;
return x.href?`<li><a class="row" href="${x.href}">${h}<span class="badge">${window.CTA} ▶</span></a></li>`
:`<li><div class="row">${h}<span class="badge">🔒 COMING SOON</span></div></li>`}).join('')})();
