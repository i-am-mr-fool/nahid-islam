const navButtons=[...document.querySelectorAll('.nav-link')];
const navShell=document.querySelector('.nav-shell');
const navSlider=document.getElementById('navSlider');
const sections=[...document.querySelectorAll('.section')];
const mobileMenu=document.getElementById('mobileMenu');
let current='home';

function moveSlider(button){
  if(!button||window.innerWidth<=800)return;
  const shell=navShell.getBoundingClientRect(), rect=button.getBoundingClientRect();
  navSlider.style.width=rect.width+'px';
  navSlider.style.transform=`translateX(${rect.left-shell.left-5}px)`;
}
function setActive(id){
  current=id;
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.target===id));
  moveSlider(navButtons.find(b=>b.dataset.target===id));
}
function goToSection(id){
  const target=document.getElementById(id);
  if(!target)return;
  navShell.classList.remove('open');
  mobileMenu?.setAttribute('aria-expanded','false');
  target.scrollIntoView({behavior:'smooth',block:'start'});
  setActive(id);
}
document.querySelectorAll('[data-target]').forEach(el=>el.addEventListener('click',()=>goToSection(el.dataset.target)));
window.addEventListener('resize',()=>moveSlider(navButtons.find(b=>b.dataset.target===current)));
mobileMenu?.addEventListener('click',()=>{
  navShell.classList.toggle('open');
  mobileMenu.setAttribute('aria-expanded',navShell.classList.contains('open'));
});
const initial=location.hash.replace('#','');
if(sections.some(s=>s.id===initial)){
  setTimeout(()=>document.getElementById(initial)?.scrollIntoView(),80);
  setActive(initial);
}else moveSlider(navButtons[0]);

// Keep the navigation state in sync as the visitor scrolls through the page.
const sectionObserver=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(visible)setActive(visible.target.id);
},{rootMargin:'-25% 0px -45% 0px',threshold:[0,.15,.3,.5,.7]});
sections.forEach(section=>sectionObserver.observe(section));

const themeToggle=document.getElementById('themeToggle');
const themeIcon=document.getElementById('themeIcon');
const savedTheme=localStorage.getItem('nahid-theme');
if(savedTheme==='light')document.body.classList.add('light');
function updateThemeIcon(){themeIcon.textContent=document.body.classList.contains('light')?'☾':'☼';}
updateThemeIcon();
themeToggle.addEventListener('click',()=>{
  document.body.classList.toggle('light');
  localStorage.setItem('nahid-theme',document.body.classList.contains('light')?'light':'dark');
  updateThemeIcon();
});
document.getElementById('year').textContent=new Date().getFullYear();
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('pageProgress').style.width=(max>0?window.scrollY/max*100:0)+'%';
},{passive:true});

// Scroll-reactive logo scale eases back to its normal size after each scroll movement.
let logoScrollTimer;
const brand=document.querySelector('.brand');
window.addEventListener('scroll',()=>{
  const now=window.scrollY;
  brand.style.transform=`scale(${now>10?1.08:1})`;
  brand.style.transition='transform .45s cubic-bezier(.2,.8,.2,1)';
  clearTimeout(logoScrollTimer);
  logoScrollTimer=setTimeout(()=>brand.style.transform='scale(1)',180);
},{passive:true});


// Reveal each main section smoothly as it enters the viewport.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.section > *');
  revealTargets.forEach((element, index) => {
    element.classList.add('scroll-reveal');
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });

  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll('.section > *').forEach(element => {
    element.classList.add('is-visible');
  });
}
