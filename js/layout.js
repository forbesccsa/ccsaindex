/* Header and footer for EVERY page. Edit them here once. */
document.getElementById("site-header").outerHTML = `
<div class="topline"><div class="shell"><span>Forbes College · Chitwan, Nepal</span><span>Student-led. Community-driven.</span></div></div><header><div class="shell nav"><a href="index.html" class="logo"><img src="assets/logo.png" alt="Forbes CCSA official logo" class="brand-logo"><span>FORBES<span class="accent">.</span>CCSA</span></a><nav class="navlinks" id="navlinks"><a href="index.html#about">About</a><a href="index.html#architecture">Team</a><a href="events.html">Events</a><a href="resources.html">Resources</a><a href="gallery.html">Gallery</a><a href="index.html#wins">Achievements</a><a href="quiz.html">Quiz</a><a href="index.html#charter">Charter</a></nav><a class="nav-cta" href="index.html#newsletter">JOIN NEWSLETTER ↗</a><button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark theme" aria-pressed="false" title="Switch to dark theme"><span aria-hidden="true">☾</span></button><button class="hamb" id="hamb" aria-expanded="false" aria-controls="navlinks">Menu ☰</button></div></header>`;
document.getElementById("site-footer").outerHTML = `
<footer><div class="shell"><span>© <span id="year">2026</span> Forbes CCSA · Forbes College, Chitwan · Developed by <a href="https://angadthapa.com.np" target="_blank" rel="noopener noreferrer">Angad Thapa</a></span><span><a href="#">Back to top ↑</a> &nbsp; · &nbsp; <a href="certificate.html">Certificates</a> &nbsp; · &nbsp; <a href="index.html#charter">Charter</a></span></div></footer>`;
const nav=document.getElementById('navlinks'),hamb=document.getElementById('hamb');
const menu=o=>{nav.classList.toggle('open',o);hamb.setAttribute('aria-expanded',String(o))};
hamb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.tagName==='A')menu(false)});
document.getElementById('year').textContent=new Date().getFullYear();
const themeToggle=document.getElementById('themeToggle');
const applyTheme=dark=>{
  document.documentElement.dataset.theme=dark?'dark':'light';
  themeToggle.setAttribute('aria-pressed',String(dark));
  const label=dark?'Switch to light theme':'Switch to dark theme';
  themeToggle.setAttribute('aria-label',label);
  themeToggle.title=label;
  themeToggle.firstElementChild.textContent=dark?'☀':'☾';
};
applyTheme(localStorage.getItem('ccsa-theme')==='dark');
themeToggle.addEventListener('click',()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  applyTheme(dark);
  localStorage.setItem('ccsa-theme',dark?'dark':'light');
});

if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  const cursorFollower=document.createElement('span');
  cursorFollower.className='cursor-follower';
  cursorFollower.setAttribute('aria-hidden','true');
  document.body.append(cursorFollower);
  window.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch')return;
    cursorFollower.style.setProperty('--cursor-x',`${event.clientX}px`);
    cursorFollower.style.setProperty('--cursor-y',`${event.clientY}px`);
    cursorFollower.classList.add('is-visible');
  });
  document.addEventListener('pointerleave',()=>cursorFollower.classList.remove('is-visible'));
}
