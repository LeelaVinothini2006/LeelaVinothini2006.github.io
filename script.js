(function(){
var d=document,r=d.documentElement;
d.getElementById('theme').addEventListener('click',function(){
var dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
r.setAttribute('data-theme',dark?'light':'dark');
});
var bar=d.getElementById('bar');
addEventListener('scroll',function(){var h=r.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
var words=['Aspiring Full Stack Developer','React Enthusiast','Problem Solver','Lifelong Learner'],wi=0,ci=0,del=false,t=d.getElementById('typed');
function type(){var w=words[wi];ci+=del?-1:1;t.textContent=w.slice(0,ci);var s=del?40:80;
if(!del&&ci===w.length){del=true;s=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;s=300}
setTimeout(type,s)}
type();
function count(el){var n=+el.dataset.n,i=0,iv=setInterval(function(){i++;el.textContent=i;if(i>=n){el.textContent=n+'+';clearInterval(iv)}},160)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');
e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
})();