// Suara klik + render daftar kartu untuk komik.html dan cover.html
(()=>{const s=new Audio('Klik.mp3');s.volume=.5;
document.addEventListener('click',e=>{if(e.target.closest('a,button'))s.cloneNode().play().catch(()=>{})});
const L=document.getElementById('list'),I=window.ITEMS;if(!L||!I)return;
L.innerHTML=I.map((x,i)=>{const h=`<b class="num">${i+1}</b><h3>${x.t}</h3>`;
return x.href?`<a class="card" href="${x.href}">${h}<span class="badge">${window.CTA} ▶</span></a>`
:`<div class="card">${h}<span class="badge">COMING SOON</span><small>${x.s||''}</small></div>`}).join('')})();
