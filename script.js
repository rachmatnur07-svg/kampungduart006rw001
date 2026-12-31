const menuToggle=document.getElementById('menuToggle');const nav=document.getElementById('nav');menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
function openService(name){document.getElementById('serviceTitle').textContent=name;document.getElementById('serviceDialog').showModal();}
function showNotice(message){document.getElementById('noticeText').textContent=message;document.getElementById('noticeDialog').showModal();}
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();let visible=0;document.querySelectorAll('[data-search]').forEach(el=>{const match=el.dataset.search.toLowerCase().includes(q)||el.innerText.toLowerCase().includes(q);el.style.display=match?'':'none';if(match)visible++;});document.getElementById('noResults').hidden=visible>0||q==='';});
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
