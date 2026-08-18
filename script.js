/* ==========================
   DARK / LIGHT MODE
========================== */

const themeBtn = document.getElementById("theme");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

themeBtn.innerHTML="☀️";

}else{

themeBtn.innerHTML="🌙";

}

});


/* ==========================
   CUSTOM CURSOR
========================== */

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});


/* ==========================
   SCROLL REVEAL
========================== */

const observer=new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach((section)=>{

section.classList.add("hidden");

observer.observe(section);

});


/* ==========================
   PROJECT CARD HOVER
========================== */

const cards=document.querySelectorAll(".project-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/18;

const rotateX=-(y-rect.height/2)/18;

card.style.transform=`
perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


/* ==========================
   SMOOTH NAV ACTIVE LINK
========================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-200;

if(scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* ==========================
   FLOATING BLOBS SPEED
========================== */

window.addEventListener("scroll",()=>{

const scroll=window.pageYOffset;

document.querySelector(".blob1").style.transform=`translateY(${scroll*0.12}px)`;

document.querySelector(".blob2").style.transform=`translateY(${scroll*-0.10}px)`;

document.querySelector(".blob3").style.transform=`translateY(${scroll*0.08}px)`;

});


/* ==========================
   BUTTON RIPPLE
========================== */

document.querySelectorAll("a").forEach(button=>{

button.addEventListener("click",(e)=>{

const circle=document.createElement("span");

circle.classList.add("ripple");

button.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


/* ==========================
   LOADING ANIMATION
========================== */

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});


/* ==========================
   INITIAL STATE
========================== */

document.body.style.opacity="0";

document.body.style.transition="opacity .8s";