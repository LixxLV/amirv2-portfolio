function reveal(){

    const reveals =
    document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);


/* ==========================================
   SKILL BAR ANIMATION
========================================== */

function animateSkills(){

    const skillBars =
    document.querySelectorAll(".skill-fill");

    skillBars.forEach(bar => {

        const target =
        parseInt(bar.dataset.width);

        const percent =
        bar.querySelector(".skill-percent");

        let current = 0;

        const counter =
        setInterval(() => {

            if(current >= target){

                clearInterval(counter);

            }else{

                current++;

                bar.style.width =
                current + "%";

                percent.textContent =
                current + "%";

            }

        },5);

    });

}

let skillAnimated = false;

window.addEventListener("scroll", () => {

    const skillsSection =
    document.querySelector(".skill");

    if(
        skillsSection &&
        !skillAnimated &&
        skillsSection.getBoundingClientRect().top <
        window.innerHeight - 100
    ){

        animateSkills();
        skillAnimated = true;

    }

});

window.addEventListener("load", () => {

    const skillsSection =
    document.querySelector(".skill");

    if(
        skillsSection &&
        skillsSection.getBoundingClientRect().top <
        window.innerHeight
    ){

        animateSkills();
        skillAnimated = true;

    }

});


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const currentPage =
window.location.pathname.split("/").pop();

const navLinks =
document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    if(
        link.getAttribute("href")
        === currentPage
    ){

        link.classList.add("active");

    }

});

const cards =
document.querySelectorAll(
'.achievement-card'
);

cards.forEach((card,index)=>{

    card.style.transitionDelay =
    `${index * 0.1}s`;

});

const projectCards =
document.querySelectorAll(
'.project-card'
);

projectCards.forEach((card,index)=>{

    card.style.transitionDelay =
    `${index * 0.15}s`;

});

document
.querySelectorAll(
'.achievement-card, .project-card'
)
.forEach((card,index)=>{

    card.classList.add('reveal');

    card.style.transitionDelay =
    `${index * 0.1}s`;

});

window.addEventListener(
"scroll",
() => {

    const winScroll =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const scrolled =
    (winScroll / height) * 100;

    document
    .getElementById("progress-bar")
    .style.width =
    scrolled + "%";

});

/* ==========================================
   OPEN VIDEO
========================================== */
function openVideo(videoSrc){

    const modal =
    document.getElementById(
    "videoModal"
    );

    const video =
    document.getElementById(
    "popupVideo"
    );

    video.src =
    videoSrc;

    modal.style.display =
    "flex";

}

function closeVideo(){

    const modal =
    document.getElementById(
    "videoModal"
    );

    const video =
    document.getElementById(
    "popupVideo"
    );

    video.pause();

    video.src = "";

    modal.style.display =
    "none";

}