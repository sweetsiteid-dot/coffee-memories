/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        }, 800);

    }, 1200);

});

/* =========================
   INITIAL STATE
========================= */

document.body.style.overflowY = "hidden";

/* =========================
   PIN SYSTEM
========================= */

const unlockBtn =
document.getElementById("unlockBtn");

const pinInput =
document.getElementById("pinInput");

const pinError =
document.getElementById("pinError");

const pinScreen =
document.getElementById("pinScreen");

const website =
document.getElementById("website");

unlockBtn.addEventListener("click", () => {

    if(pinInput.value === "2305"){

        pinScreen.style.display = "none";

        website.style.display = "block";

        document.body.style.overflowY = "auto";

    }else{

        pinError.innerText =
        "Wrong PIN 🤎";

    }

});

/* =========================
   ENTER KEY SUPPORT
========================= */

pinInput.addEventListener("keypress", (e)=>{

    if(e.key === "Enter"){

        unlockBtn.click();

    }

});

/* =========================
   OPEN BOOK
========================= */

const openBookBtn =
document.getElementById("openBookBtn");

openBookBtn.addEventListener("click", () => {

    const music =
    document.getElementById("bgMusic");

    music.play();

    document
    .getElementById("scrapbook")
    .scrollIntoView({
        behavior:"smooth"
    });

});

/* =========================
   LETTER SYSTEM
========================= */

const openLetter =
document.getElementById("openLetter");

const letterPaper =
document.getElementById("letterPaper");

openLetter.addEventListener("click", () => {

    if(letterPaper.style.display === "block"){

        letterPaper.style.display = "none";

    }else{

        letterPaper.style.display = "block";

        letterPaper.scrollIntoView({
            behavior:"smooth"
        });

    }

});

/* =========================
   QUIZ SYSTEM
========================= */

const checkQuiz =
document.getElementById("checkQuiz");

checkQuiz.addEventListener("click", () => {

    const a1 =
    document
    .getElementById("answer1")
    .value
    .toLowerCase()
    .trim();

    const a2 =
    document
    .getElementById("answer2")
    .value
    .toLowerCase()
    .trim();

    const result =
    document.getElementById("quizResult");

    if(
        a1 === "madeline" &&
        (
            a2 === "23 mei 2026" ||
            a2 === "23 may 2026"
        )
    ){

        result.style.color = "#6D4C41";

        result.innerText =
        "Correct! Memory unlocked 🤎";

        document
        .getElementById("specialMemory")
        .scrollIntoView({
            behavior:"smooth"
        });

    }else{

        result.style.color = "#C62828";

        result.innerText =
        "Oops, coba lagi ya 🤎";

    }

});

/* =========================
   SPECIAL MEMORY
========================= */

const revealBtn =
document.getElementById("revealBtn");

revealBtn.addEventListener("click", () => {

    document
    .getElementById("specialPhoto")
    .classList.add("show");

});

/* =========================
   RELATIONSHIP COUNTER
========================= */

function updateCounter(){

    const startDate =
    new Date("2026-05-23T00:00:00");

    const now =
    new Date();

    const diff =
    now.getTime() -
    startDate.getTime();

    const days =
    Math.floor(
        diff /
        (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        diff /
        (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        diff /
        (1000 * 60)
    );

    document
    .getElementById("days")
    .innerText = days;

    document
    .getElementById("hours")
    .innerText = hours;

    document
    .getElementById("minutes")
    .innerText = minutes;

}

updateCounter();

setInterval(updateCounter,1000);

/* =========================
   SECRET MESSAGE
========================= */

const stars =
document.querySelectorAll(".secret-star");

let clickedStars = 0;

const starProgress =
document.getElementById("starProgress");

stars.forEach(star => {

    star.addEventListener("click", () => {

        if(
            !star.classList.contains("active")
        ){

            star.classList.add("active");

            clickedStars++;

            starProgress.innerText =
            `Find all the stars (${clickedStars}/5)`;

        }

        if(clickedStars >= 5){

            starProgress.innerText =
            "Secret Message Unlocked 🤎";

            document
            .getElementById("secretMessage")
            .style.display = "block";

            document
            .getElementById("secretMessage")
            .scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

/* =========================
   REPLAY MEMORIES
========================= */

const replayBtn =
document.getElementById("replayBtn");

replayBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* =========================
   OPTIONAL SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(
".chapter"
);

function revealOnScroll(){

    revealElements.forEach(el => {

        const top =
        el.getBoundingClientRect().top;

        const trigger =
        window.innerHeight - 100;

        if(top < trigger){

            el.style.opacity = "1";

            el.style.transform =
            "translateY(0)";

        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
    "translateY(40px)";

    el.style.transition =
    "all .8s ease";

});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* =========================
   MUSIC AUTOPLAY FIX
========================= */

document.addEventListener(
"click",
() => {

    const music =
    document.getElementById("bgMusic");

    if(music.paused){

        music.play().catch(() => {});

    }

},
{
    once:true
}
);
