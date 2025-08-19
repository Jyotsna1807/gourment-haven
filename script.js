// toggle side menu
function toggleMenu(){
  const menu = document.getElementById('siteNav') || document.querySelector('.side-menu');
  const overlay = document.getElementById('overlay');
  if(!menu) return;
  if(menu.style.width === '320px'){
    menu.style.width = '0';
    if(overlay) overlay.style.display = 'none';
    menu.setAttribute('aria-hidden','true');
  } else {
    menu.style.width = '320px';
    if(overlay) overlay.style.display = 'block';
    menu.setAttribute('aria-hidden','false');
  }
}


