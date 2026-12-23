/* Header and footer for EVERY page. Edit them here once. */
document.getElementById("site-header").outerHTML = `
<div class="topline"><div class="shell"><span>Forbes College · Chitwan, Nepal</span><span>Student-led. Community-driven.</span></div></div><header><div class="shell nav"><a href="index.html" class="logo"><img src="assets/logo.png" alt="Forbes CCSA official logo" class="brand-logo"><span>FORBES<span class="accent">.</span>CCSA</span></a><nav class="navlinks" id="navlinks"><a href="index.html#about">About</a><a href="index.html#architecture">Team</a><a href="events.html">Events</a><a href="resources.html">Resources</a><a href="gallery.html">Gallery</a><a href="index.html#wins">Achievements</a><a href="quiz.html">Quiz</a><a href="index.html#charter">Charter</a></nav><a class="nav-cta" href="index.html#newsletter">JOIN NEWSLETTER ↗</a><button class="hamb" id="hamb" aria-expanded="false" aria-controls="navlinks">Menu ☰</button></div></header>`;
document.getElementById("site-footer").outerHTML = `
<footer><div class="shell"><span>© <span id="year">2026</span> Forbes CCSA · Forbes College, Chitwan</span><span><a href="#">Back to top ↑</a> &nbsp; · &nbsp; <a href="certificate.html">Certificates</a> &nbsp; · &nbsp; <a href="index.html#charter">Charter</a></span></div></footer>`;
const nav=document.getElementById('navlinks'),hamb=document.getElementById('hamb');
const menu=o=>{nav.classList.toggle('open',o);hamb.setAttribute('aria-expanded',String(o))};
hamb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.tagName==='A')menu(false)});
document.getElementById('year').textContent=new Date().getFullYear();
