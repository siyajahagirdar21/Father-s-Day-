let popped = 0;
let total = 6;

const photos =
document.querySelectorAll(".memory");

/* BALLOONS */

function createBalloon(){

    const balloon =
    document.createElement("div");

    balloon.classList.add("balloon");

    balloon.innerHTML = "🎈";

    balloon.style.left =
    Math.random()*90 + "vw";

    document.body.appendChild(balloon);

    balloon.addEventListener("click",()=>{

        createConfetti(
            balloon.offsetLeft,
            balloon.offsetTop
        );

        balloon.remove();

        popped++;

        photos[popped-1]
        .classList.remove(
            "hidden-photo"
        );

        document.getElementById(
            "bar"
        ).style.width =
        (popped/total)*100 + "%";

        if(popped===total){

            launchCelebration();
        }
    });
}

/* CREATE 6 BALLOONS */

for(let i=0;i<total;i++){

    setTimeout(()=>{

        createBalloon();

    },i*800);
}

/* CONFETTI */

function createConfetti(x,y){

    for(let i=0;i<20;i++){

        const confetti =
        document.createElement("div");

        confetti.classList.add(
            "confetti"
        );

        confetti.style.left =
        x + "px";

        confetti.style.top =
        y + "px";

        document.body.appendChild(
            confetti
        );

        setTimeout(()=>{

            confetti.style.transform =
            `translate(
            ${Math.random()*300-150}px,
            ${Math.random()*300-150}px
            )`;

            confetti.style.opacity=0;

        },10);

        setTimeout(()=>{

            confetti.remove();

        },1000);

    }
}

function launchCelebration(){

    for(let i=0;i<150;i++){

        setTimeout(()=>{

            createConfetti(
                window.innerWidth/2,
                window.innerHeight/2
            );

        },i*25);
    }
}

/* FLOATING HEARTS */

setInterval(createHeart,500);

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left =
    Math.random()*100 + "vw";

    document.body.appendChild(
        heart
    );

    setTimeout(()=>{

        heart.remove();

    },6000);
}