var EJ={publicKey:"J-7C19hInMqktzSrS",service:"service_y7ps96d",toMe:"template_gjfw3rm",autoReply:""};
var form=document.getElementById("f"),ok=document.getElementById("ok"),sendBtn=form.querySelector("button[type=submit]");
function say(m,good){ok.style.display="block";ok.style.color=good?"var(--p1)":"#b91c1c";ok.textContent=m}
form.onsubmit=async function(e){e.preventDefault();if(form.hp.value)return;
 var p={name:form.n.value.trim(),email:form.e.value.trim(),subject:form.s.value.trim()||"Portfolio enquiry",message:form.m.value.trim()};
 if(EJ.publicKey.indexOf("YOUR_")===0||!window.emailjs){say("Opening your email app to send this message.",true);location.href="mailto:krishrauniyar43@gmail.com?subject="+encodeURIComponent(p.subject)+"&body="+encodeURIComponent("Name: "+p.name+"\nEmail: "+p.email+"\n\n"+p.message);return}
 sendBtn.disabled=true;sendBtn.textContent="Sending...";
 try{emailjs.init({publicKey:EJ.publicKey});await emailjs.send(EJ.service,EJ.toMe,p);
  if(EJ.autoReply&&EJ.autoReply.indexOf("YOUR_")!==0){try{await emailjs.send(EJ.service,EJ.autoReply,p)}catch(_){}}
  form.reset();say("Thanks "+p.name+"! Your message was sent, and a confirmation email is on its way to "+p.email+".",true)}
 catch(err){say("Sorry, the message could not be sent. Please try again or email krishrauniyar43@gmail.com directly.",false)}
 sendBtn.disabled=false;sendBtn.textContent="Send message"};

var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".tech i,.card,.cc,.stat,.photo,.soc a,.pc").forEach(function(el){
 el.classList.add("tilt");if(el.classList.contains("photo"))el.classList.add("noglare");
 var max=el.classList.contains("tech")||el.tagName==="I"?22:8;
 el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.classList.remove("leave");el.style.setProperty("--ry",((x-.5)*max*2).toFixed(1)+"deg");el.style.setProperty("--rx",((.5-y)*max*2).toFixed(1)+"deg");el.style.setProperty("--s",el.tagName==="I"?1.12:1.03);el.style.setProperty("--mx",x*100+"%");el.style.setProperty("--my",y*100+"%")});
 el.addEventListener("mouseleave",function(){el.classList.add("leave");el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg");el.style.setProperty("--s",1)});
});
var W=["Full Stack Development","Machine Learning","Computer Vision","Problem Solving"],wi=0,ci=0,del=false,ty=document.getElementById("typed");
function type(){var w=W[wi];ty.textContent=w.slice(0,ci);if(reduce){ty.textContent=w;return}
 if(!del&&ci<w.length){ci++;setTimeout(type,90)}else if(!del){del=true;setTimeout(type,1400)}else if(ci>0){ci--;setTimeout(type,45)}else{del=false;wi=(wi+1)%W.length;setTimeout(type,300)}}
type();
var bar=document.getElementById("bar"),topb=document.getElementById("top");
function sc(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+"%";topb.classList.toggle("show",h.scrollTop>500)}
addEventListener("scroll",sc,{passive:true});sc();
topb.onclick=function(){scrollTo({top:0,behavior:reduce?"auto":"smooth"})};
var secs=document.querySelectorAll("section[id],header[id]"),lk=document.querySelectorAll(".links a");
if("IntersectionObserver"in window){new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){lk.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"}).observe&&(function(){var o=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)lk.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});secs.forEach(function(s){o.observe(s)});
 var c=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;c.unobserve(en.target);var b=en.target,to=parseFloat(b.dataset.to),dec=b.dataset.to.indexOf(".")>-1,suf=b.textContent.indexOf("+")>-1?"+":"",st=null;
  if(reduce)return;(function f(ts){st=st||ts;var p=Math.min((ts-st)/1200,1);b.textContent=(to*p).toFixed(dec?1:0)+(p===1?suf:"");if(p<1)requestAnimationFrame(f)})(performance.now())})},{threshold:.6});
 document.querySelectorAll("[data-to]").forEach(function(b){c.observe(b)})})();}
document.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){document.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===b)});var f=b.dataset.f;document.querySelectorAll(".cc").forEach(function(c){c.hidden=!(f==="all"||c.dataset.cat===f)})}});
var PD={"attendx": {"n": "AttendX: Smart Attendance System", "repo": "https://github.com/krish693/face_recognition_system", "t": ["Python", "Tkinter", "OpenCV", "MySQL"], "d": ["AttendX is a desktop app I built to take attendance with face recognition, so nobody has to call out names or pass around a sheet. It is written in Python, and the interface is made with Tkinter.", "For the recognition part it uses the LBPH (Local Binary Patterns Histogram) recognizer from OpenCV. The app learns each student's face and then matches faces from the camera against what it has learned.", "Student details are kept in a MySQL database. Whenever a student is recognized, their attendance is logged automatically, and the saved records can be turned into attendance reports whenever they are needed."]}, "resume": {"n": "AI Resume Analyzer", "repo": "https://github.com/krish693/AI-resume-analyzer", "t": ["FastAPI", "React", "spaCy", "Tailwind CSS"], "d": ["AI Resume Analyzer is a web app that reads a resume and shows how it would look to an ATS, the software many companies use to filter applications. The backend is built with FastAPI and the frontend with React and Tailwind CSS.", "The backend pulls the text out of a resume and organizes it into structured sections. spaCy handles the language processing: it finds the skills mentioned and matches them against keywords.", "The result is a set of ATS-focused insights, shown in a layout that works on both phones and larger screens."]}},det=document.getElementById("detail"),wasDv=false;
function route(){var m=location.hash.match(/^#project-(\w+)$/),p=m&&PD[m[1]];
 if(p){var c=document.querySelector('.pc[data-p="'+m[1]+'"] .pimg');
  document.getElementById("dT").textContent=p.n;document.getElementById("dI").innerHTML=c.innerHTML.replace(/g1"/g,'g1d"').replace(/#g1\)/g,'#g1d)');
  document.getElementById("dS").innerHTML=p.t.map(function(x){return"<span>"+x+"</span>"}).join("");document.getElementById("dG").href=p.repo;
  document.getElementById("dD").innerHTML=p.d.map(function(x){return"<p>"+x+"</p>"}).join("");
  document.body.classList.add("dv");wasDv=true;scrollTo(0,0);document.title=p.n+" | Krish Rauniyar"}
 else if(wasDv){document.body.classList.remove("dv");wasDv=false;document.title="Krish Rauniyar | Full Stack Developer";
  var el=document.getElementById(location.hash.slice(1))||document.getElementById("projects");if(el.hidden)el=document.getElementById("projects");setTimeout(function(){el.scrollIntoView()},0)}}
document.querySelectorAll(".pgh").forEach(function(g){g.addEventListener("click",function(e){e.stopPropagation();window.open(PD[g.closest(".pc").dataset.p].repo,"_blank","noopener")})});
document.querySelectorAll(".pc").forEach(function(c){c.addEventListener("click",function(){location.hash="project-"+c.dataset.p});c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();location.hash="project-"+c.dataset.p}})});
addEventListener("hashchange",route);route();
var certs=document.getElementById("certs");
function showCerts(){certs.hidden=false;setTimeout(function(){certs.scrollIntoView({behavior:reduce?"auto":"smooth"})},40)}
document.addEventListener("click",function(e){var a=e.target.closest('a[href="#certs"]');if(a){e.preventDefault();if(document.body.classList.contains("dv")){certs.hidden=false;location.hash="certs"}else showCerts()}});
document.getElementById("hideC").onclick=function(){certs.hidden=true;document.getElementById("more").scrollIntoView({behavior:reduce?"auto":"smooth"})};
if(location.hash==="#certs")certs.hidden=false;
