const version=window.BEYOND100_RELEASES?.currentVersion;
if(version){document.documentElement.dataset.appVersion=version;document.querySelectorAll('[data-b100-release]').forEach(el=>el.textContent='v'+version);}
document.addEventListener('click',e=>{for(const menu of document.querySelectorAll('.b100-lab-menu[open]'))if(!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=document.querySelector('.b100-lab-menu[open]');if(menu){menu.open=false;menu.querySelector('summary')?.focus();}}});
