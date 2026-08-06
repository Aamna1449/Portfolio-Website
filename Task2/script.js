// =========================
// Typing Animation
// =========================

const words = [
    "Full Stack Web Developer",
    "Web Designer",
    "C/C++ Programmer",
    "Problem Solver"
    
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typing.textContent = currentWord.substring(0,charIndex--);

    }else{

        typing.textContent = currentWord.substring(0,charIndex++);

    }

    let speed = isDeleting ? 80 : 150;

    if(!isDeleting && charIndex === currentWord.length+1){

        isDeleting = true;
        speed = 1200;

    }

    if(isDeleting && charIndex === 0){

        isDeleting = false;
        wordIndex++;

        if(wordIndex === words.length){
            wordIndex = 0;
        }
    }

    setTimeout(typeEffect,speed);

}

typeEffect();


// =========================
// Active Navbar
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});


// =========================
// Scroll Reveal
// =========================

const revealElements = document.querySelectorAll(
".skill-card,.project-card,.about-container,.contact-box"
);

function reveal(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;

        const top = element.getBoundingClientRect().top;

        if(top < windowHeight-100){

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


// =========================
// Navbar Shadow
// =========================

window.addEventListener("scroll",()=>{

    const header = document.querySelector("header");

    if(window.scrollY>50){

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.5)";

    }

    else{

        header.style.boxShadow="none";

    }

});