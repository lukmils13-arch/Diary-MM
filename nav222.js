/* Independent drawer; legacy renderers continue to own the six-button nav. */
(()=>{
const toggle=document.getElementById('menu-toggle'), backdrop=document.getElementById('menu-backdrop');
const drawer=document.createElement('aside');drawer.id='mm-drawer';drawer.hidden=true;drawer.setAttribute('aria-label','Další funkce diáře');drawer.innerHTML='<div class="mm-drawer-title"><strong>Nabídka</strong><button type="button" aria-label="Zavřít nabídku">×</button></div>';
const entries=[['Události a nejbližší termíny',()=>location.hash='vyroci'],['Poznámky',()=>location.hash='poznamky'],['Pracovní Diář',()=>location.hash='prace'],['Moje Šablony',()=>v22Templates()],['Odkazy',()=>location.hash='odkazy'],['Návody',()=>openGuides()],['Koš',()=>v22TrashPage()],['Záloha a Obnovení',()=>openSettings()],['Nastavení',()=>openSettings()],['O Aplikaci',()=>showDialog('O Aplikaci','<p>Osobní Diář MM · 2.2.2</p><p>Data jsou uložena v tomto prohlížeči. Pravidelně vytvářejte zálohy.</p>',()=>modal.close(),'Zavřít')]];
for(const [label,action] of entries){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{toggleMobileMenu(false);action()};drawer.append(b)}
document.body.append(drawer);toggle.setAttribute('aria-controls',drawer.id);
window.toggleMobileMenu=function(force){const open=typeof force==='boolean'?force:drawer.hidden;drawer.hidden=!open;backdrop.hidden=!open;toggle.setAttribute('aria-expanded',String(open));document.body.classList.remove('menu-open');if(open)drawer.querySelector('button').focus();};
drawer.querySelector('button').onclick=()=>{toggleMobileMenu(false);toggle.focus()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden){toggleMobileMenu(false);toggle.focus()}});
const prev=window.render;window.render=function(){prev();const nav=document.getElementById('nav');nav.querySelectorAll('button').forEach(b=>{if(b.querySelector('.mm-nav-label'))return;const icon=b.querySelector('span');const label=document.createElement('span');label.className='mm-nav-label';label.textContent=b.textContent.slice(icon?.textContent.length||0).trim();b.replaceChildren(...(icon?[icon,label]:[label]));});};render();
})();
