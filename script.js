// ==========================================
// Typing Animation
// ==========================================

new Typed("#typing", {
    strings: [
        "Web Developer",
        "AI Enthusiast",
        "Cloud Learner",
        "Problem Solver"
    ],
    typeSpeed: 80,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
});

// ==========================================
// AOS Animation
// ==========================================

AOS.init({
    duration: 1000,
    once: true
});

// ==========================================
// Mobile Menu Toggle
// ==========================================

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// ==========================================
// Active Navbar Link
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("text-cyan-400");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("text-cyan-400");

        }

    });

});

// ==========================================
// Smooth Scroll
// ==========================================

// document.querySelectorAll('a[href^="#"]').forEach(anchor => {

//     anchor.addEventListener("click", function(e){

//         e.preventDefault();

//         document.querySelector(this.getAttribute("href"))
//         .scrollIntoView({
//             behavior:"smooth"
//         });

//     });

// });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});

// ==========================================
// Back To Top Button
// ==========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className =
"fixed bottom-8 right-8 w-12 h-12 rounded-full bg-cyan-400 text-black text-2xl shadow-lg hidden z-50 hover:scale-110 duration-300";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.classList.remove("hidden");

    }else{

        topBtn.classList.add("hidden");

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ==========================================
// Scroll Progress Bar
// ==========================================

const progress=document.createElement("div");

progress.style.position="fixed";
progress.style.top="0";
progress.style.left="0";
progress.style.height="4px";
progress.style.background="#00D4FF";
progress.style.width="0%";
progress.style.zIndex="9999";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

let scrollTop=document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let percent=(scrollTop/height)*100;

progress.style.width=percent+"%";

});

// ==========================================
// Contact Form
// ==========================================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Thank You! Your message has been sent.");

form.reset();

});

}

// ==========================================
// Particle Background
// ==========================================

tsParticles.load("tsparticles",{

background:{
color:"#000000"
},

particles:{

number:{
value:80
},

color:{
value:"#00D4FF"
},

links:{
enable:true,
color:"#00D4FF",
distance:150
},

move:{
enable:true,
speed:1
},

size:{
value:2
}

}

});
// ==========================================
// Loading Screen
// ==========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        }, 500);

    }, 1200);

});
// ==========================================
// Cursor Glow
// ==========================================

const cursor=document.getElementById("cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});