/* =========================================
   MOVIESTREAM
   PREMIUM HERO SLIDER
========================================= */

let heroMovies = [];
let heroIndex = 0;
let heroTimer = null;


/* =========================================
   INITIALIZE
========================================= */

function initHero() {

    if (
        typeof movies === "undefined"
    ) {
        return;
    }

    heroMovies =
        movies.slice(0, 5);

    if (
        heroMovies.length === 0
    ) {
        return;
    }

    createHeroDots();

    showHero(0);

    startHeroAutoPlay();

    setupHeroControls();

}


/* =========================================
   SHOW HERO
========================================= */

function showHero(index) {

    if (
        index < 0
    ) {
        index =
            heroMovies.length - 1;
    }

    if (
        index >= heroMovies.length
    ) {
        index = 0;
    }

    heroIndex = index;

    const movie =
        heroMovies[heroIndex];

    const background =
        document.getElementById(
            "heroBackground"
        );

    const title =
        document.getElementById(
            "heroTitle"
        );

    const rating =
        document.getElementById(
            "heroRating"
        );

    const year =
        document.getElementById(
            "heroYear"
        );

    const duration =
        document.getElementById(
            "heroDuration"
        );

    const genre =
        document.getElementById(
            "heroGenre"
        );

    const quality =
        document.getElementById(
            "heroQuality"
        );

    const description =
        document.getElementById(
            "heroDescription"
        );


    /* Background */

    background.style.backgroundImage =
        `url("${movie.poster}")`;


    /* Information */

    title.textContent =
        movie.title;

    rating.textContent =
        `★ ${movie.rating}`;

    year.textContent =
        movie.year;

    duration.textContent =
        movie.duration;

    genre.textContent =
        movie.genre;

    quality.textContent =
        movie.quality;

    description.textContent =
        movie.description;


    updateHeroDots();

}


/* =========================================
   DOTS
========================================= */

function createHeroDots() {

    const dots =
        document.getElementById(
            "heroDots"
        );

    if (!dots) {
        return;
    }

    dots.innerHTML = "";

    heroMovies.forEach(
        (movie, index) => {

            const dot =
                document.createElement(
                    "button"
                );

            dot.className =
                "hero-dot";

            dot.dataset.index =
                index;

            dot.setAttribute(
                "aria-label",
                `Show ${movie.title}`
            );

            dot.addEventListener(
                "click",
                () => {

                    showHero(index);

                    restartHeroAutoPlay();

                }
            );

            dots.appendChild(dot);

        }
    );

}


/* =========================================
   UPDATE DOTS
========================================= */

function updateHeroDots() {

    const dots =
        document.querySelectorAll(
            ".hero-dot"
        );

    dots.forEach(
        (dot, index) => {

            dot.classList.toggle(
                "active",
                index === heroIndex
            );

        }
    );

}


/* =========================================
   NEXT
========================================= */

function nextHero() {

    showHero(
        heroIndex + 1
    );

}


/* =========================================
   PREVIOUS
========================================= */

function previousHero() {

    showHero(
        heroIndex - 1
    );

}


/* =========================================
   CONTROLS
========================================= */

function setupHeroControls() {

    const next =
        document.getElementById(
            "heroNext"
        );

    const prev =
        document.getElementById(
            "heroPrev"
        );

    const play =
        document.getElementById(
            "heroPlayBtn"
        );

    const info =
        document.getElementById(
            "heroInfoBtn"
        );


    next?.addEventListener(
        "click",
        () => {

            nextHero();

            restartHeroAutoPlay();

        }
    );


    prev?.addEventListener(
        "click",
        () => {

            previousHero();

            restartHeroAutoPlay();

        }
    );


    play?.addEventListener(
        "click",
        () => {

            const movie =
                heroMovies[heroIndex];

            openMovie(movie);

        }
    );


    info?.addEventListener(
        "click",
        () => {

            const movie =
                heroMovies[heroIndex];

            openMovie(movie);

        }
    );

}


/* =========================================
   AUTO PLAY
========================================= */

function startHeroAutoPlay() {

    heroTimer =
        setInterval(
            () => {

                nextHero();

            },
            6000
        );

}


/* =========================================
   RESTART AUTO PLAY
========================================= */

function restartHeroAutoPlay() {

    clearInterval(
        heroTimer
    );

    startHeroAutoPlay();

}


/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
    "keydown",
    event => {

        const player =
            document.getElementById(
                "playerModal"
            );

        const search =
            document.getElementById(
                "searchPanel"
            );


        if (
            player?.classList.contains(
                "active"
            )
        ) {
            return;
        }

        if (
            search?.classList.contains(
                "active"
            )
        ) {
            return;
        }


        if (
            event.key === "ArrowRight"
        ) {

            nextHero();

            restartHeroAutoPlay();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            previousHero();

            restartHeroAutoPlay();

        }

    }
);


/* =========================================
   START
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initHero();

    }
);