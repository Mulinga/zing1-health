(function(){
document.documentElement.classList.add('js');
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(ev){if(ev.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}});}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(el){io.observe(el)});}
else{els.forEach(function(el){el.classList.add('in')})}
var f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
 var d=new FormData(f),to=f.getAttribute('data-email');
 var sub=encodeURIComponent('Enquiry from '+(d.get('name')||'website visitor'));
 var body=encodeURIComponent('Name: '+d.get('name')+'\nOrganisation: '+(d.get('org')||'-')+'\nEmail: '+d.get('email')+'\nInterest: '+d.get('topic')+'\n\n'+d.get('message'));
 window.location.href='mailto:'+to+'?subject='+sub+'&body='+body;});}
})();