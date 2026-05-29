const container = document.querySelector(".scroll-container");
const sections = document.querySelectorAll(".panel");
const navItems = document.querySelectorAll(".nav-item");

/* =========================
   NAVIGATION
========================= */

navItems.forEach(item => {

    item.addEventListener("click", () => {

        const target = item.dataset.target;

        // const section =
        //     document.getElementById(target);

        // const index =
        //     [...sections].indexOf(section);

        // document
        //     .getElementById(target)
        //     .scrollIntoView({
        //         behavior: "smooth"
        //     });


        // navItems.forEach(nav =>
        //     nav.classList.remove("active")
        // );

        // item.classList.add("active");

        document
            .getElementById(target)
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });

});

/* =========================
   MUSIC
========================= */

const musicBtn =
    document.getElementById("musicBtn");

const music =
    document.getElementById("bgMusic");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        musicBtn.textContent = "⏸";

    } else {

        music.pause();

        musicBtn.textContent = "▶";

    }

    playing = !playing;

});

/* =========================
   FLOATING DECORATIONS
========================= */

const floatingContainer =
    document.querySelector(".floating-container");

const symbols = [
    "☕",
    "⭐",
    "✨",
    "🎉",
    "🎊",
    "🍂"
];

function createFloatingItem() {

    const item =
        document.createElement("div");

    item.classList.add("float-item");

    item.innerText =
        symbols[
            Math.floor(
                Math.random() * symbols.length
            )
        ];

    item.style.left =
        Math.random() * 100 + "vw";

    item.style.animationDuration =
        (5 + Math.random() * 4) + "s";

    item.style.fontSize =
        (18 + Math.random() * 20) + "px";

    floatingContainer.appendChild(item);

    setTimeout(() => {

        item.remove();

    }, 9000);

}

setInterval(createFloatingItem, 700);

/* =========================
   AUTO FADE-IN ANIMATION
========================= */

const cards = document.querySelectorAll(
    ".card, .timeline-card, .memory-card, .hero-card"
);

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(40px)";

    setTimeout(() => {

        card.style.transition =
            "all 0.8s ease";

        card.style.opacity = "1";

        card.style.transform =
            "translateY(0)";

    }, index * 180);

});


function updateSection() {

    container.style.transform =
        `translateY(-${currentSection * 100}vh)`;

    navItems.forEach(nav =>
        nav.classList.remove("active")
    );

    navItems[currentSection]
        .classList.add("active");

}


/* =========================
   ACTIVE NAV ON LOAD
========================= */

navItems[0].classList.add("active");

/* =========================
   OPTIONAL WELCOME EFFECT
========================= */

window.addEventListener("load", () => {

    const hero =
        document.querySelector(".hero-card");

    hero.animate(
        [
            {
                opacity: 0,
                transform:
                    "translateY(50px)"
            },
            {
                opacity: 1,
                transform:
                    "translateY(0)"
            }
        ],
        {
            duration: 1200,
            easing: "ease-out"
        }
    );

});

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            navItems.forEach(btn =>
                btn.classList.remove("active")
            );

            const id = entry.target.id;

            document
                .querySelector(
                    `[data-target="${id}"]`
                )
                ?.classList.add("active");
        }

    });

},
{
    threshold:0.4
}
);

sections.forEach(section => {
    observer.observe(section);
});