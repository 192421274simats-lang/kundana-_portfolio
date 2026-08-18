/* =========================================================
   KUNDANA GOWRI PULI PORTFOLIO
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.getElementById("navMenu");


if (menuButton) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("show");

    });

}


document.querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

        });

    });



/* =========================================================
   PROFILE IMAGE 3D FLIP
========================================================= */

const profileFlip =
    document.getElementById("profileFlip");


if (profileFlip) {

    profileFlip.addEventListener("click", () => {

        profileFlip.classList.toggle("flipped");

    });

}



/* =========================================================
   CLICK GLOW / RIPPLE
========================================================= */

document.addEventListener("click", (event) => {

    const ripple =
        document.createElement("div");

    ripple.className =
        "click-ripple";

    ripple.style.left =
        event.clientX + "px";

    ripple.style.top =
        event.clientY + "px";


    document
        .getElementById("clickEffects")
        .appendChild(ripple);


    setTimeout(() => {

        ripple.remove();

    }, 750);

});



/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-link");


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                    });


                    const activeLink =
                        document.querySelector(
                            `.nav-link[href="#${entry.target.id}"]`
                        );


                    if (activeLink) {

                        activeLink.classList.add("active");

                    }

                }

            });

        },

        {
            threshold: 0.35
        }

    );


sections.forEach(section => {

    observer.observe(section);

});



/* =========================================================
   COMMUNICATION LIVE WALLPAPER
========================================================= */

const canvas =
    document.getElementById("communicationCanvas");

const ctx =
    canvas.getContext("2d");


let width;
let height;


function resizeCanvas() {

    width =
        canvas.width =
        window.innerWidth;

    height =
        canvas.height =
        window.innerHeight;

}


resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);



/* =========================================================
   CHIP OBJECT
========================================================= */

class Chip {

    constructor() {

        this.reset();

    }


    reset() {

        this.x =
            Math.random() * width;

        this.y =
            Math.random() * height;

        this.size =
            Math.random() * 25 + 15;

        this.speedX =
            (Math.random() - 0.5) * 0.25;

        this.speedY =
            (Math.random() - 0.5) * 0.25;

        this.rotation =
            Math.random() * Math.PI * 2;

        this.rotationSpeed =
            (Math.random() - 0.5) * 0.002;

        this.alpha =
            Math.random() * 0.25 + 0.08;

    }


    update() {

        this.x += this.speedX;

        this.y += this.speedY;

        this.rotation +=
            this.rotationSpeed;


        if (
            this.x < -100 ||
            this.x > width + 100 ||
            this.y < -100 ||
            this.y > height + 100
        ) {

            this.reset();

        }

    }


    draw() {

        ctx.save();


        ctx.translate(
            this.x,
            this.y
        );


        ctx.rotate(
            this.rotation
        );


        /* COMMUNICATION NODE */

        ctx.strokeStyle =
            `rgba(155,77,255,${this.alpha})`;

        ctx.lineWidth = 1;


        ctx.strokeRect(
            -this.size / 2,
            -this.size / 2,
            this.size,
            this.size
        );


        /* NODE CENTER */

        ctx.fillStyle =
            `rgba(155,77,255,${this.alpha * 1.5})`;


        ctx.fillRect(
            -this.size * .25,
            -this.size * .25,
            this.size * .5,
            this.size * .5
        );


        /* COMMUNICATION PINS */

        const pins = 4;


        for (
            let i = 0;
            i < pins;
            i++
        ) {

            const offset =
                (-this.size / 2) +
                ((i + 0.5) *
                this.size / pins);


            /* TOP */

            ctx.beginPath();

            ctx.moveTo(
                offset,
                -this.size / 2
            );

            ctx.lineTo(
                offset,
                -this.size / 2 - 8
            );

            ctx.stroke();


            /* BOTTOM */

            ctx.beginPath();

            ctx.moveTo(
                offset,
                this.size / 2
            );

            ctx.lineTo(
                offset,
                this.size / 2 + 8
            );

            ctx.stroke();


            /* LEFT */

            ctx.beginPath();

            ctx.moveTo(
                -this.size / 2,
                offset
            );

            ctx.lineTo(
                -this.size / 2 - 8,
                offset
            );

            ctx.stroke();


            /* RIGHT */

            ctx.beginPath();

            ctx.moveTo(
                this.size / 2,
                offset
            );

            ctx.lineTo(
                this.size / 2 + 8,
                offset
            );

            ctx.stroke();

        }


        ctx.restore();

    }

}



/* =========================================================
   CREATE COMMUNICATION NODES
========================================================= */

const chips = [];


const chipCount =
    Math.min(
        35,
        Math.floor(
            window.innerWidth / 40
        )
    );


for (
    let i = 0;
    i < chipCount;
    i++
) {

    chips.push(
        new Chip()
    );

}



/* =========================================================
   COMMUNICATION CONNECTIONS
========================================================= */

function drawConnections() {

    for (
        let i = 0;
        i < chips.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < chips.length;
            j++
        ) {

            const dx =
                chips[i].x -
                chips[j].x;

            const dy =
                chips[i].y -
                chips[j].y;

            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (distance < 150) {

                const opacity =
                    (1 - distance / 150)
                    * 0.08;


                ctx.beginPath();


                ctx.moveTo(
                    chips[i].x,
                    chips[i].y
                );


                ctx.lineTo(
                    chips[j].x,
                    chips[j].y
                );


                ctx.strokeStyle =
                    `rgba(155,77,255,${opacity})`;

                ctx.lineWidth = 1;

                ctx.stroke();

            }

        }

    }

}



/* =========================================================
   ANIMATION
========================================================= */

function animateBackground() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    drawConnections();


    chips.forEach(chip => {

        chip.update();

        chip.draw();

    });


    requestAnimationFrame(
        animateBackground
    );

}


animateBackground();



/* =========================================================
   MOUSE INTERACTION
========================================================= */

let mouseX = 0;
let mouseY = 0;


document.addEventListener(
    "mousemove",
    event => {

        mouseX =
            event.clientX;

        mouseY =
            event.clientY;

    }
);



/* =========================================================
   DOWNLOAD CV
========================================================= */

const cvButton =
    document.getElementById("cvButton");


if (cvButton) {

    cvButton.addEventListener(
        "click",
        event => {

            event.preventDefault();

            alert(
                "CV will be added here soon."
            );

        }
    );

}