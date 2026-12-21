const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰';}));
document.querySelectorAll('.faq details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open){document.querySelectorAll('.faq details').forEach(other=>{if(other!==item)other.open=false;});}}));
