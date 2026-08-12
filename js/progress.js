/* =========================================
   MOVIESTREAM
   CONTINUE WATCHING
========================================= */

const PROGRESS_KEY =
    "moviestream_progress";


/* =========================================
   GET SAVED PROGRESS
========================================= */

function getMovieProgress() {

    try {

        const saved =
            localStorage.getItem(
                PROGRESS_KEY
            );

        return saved
            ? JSON.parse(saved)
            : {};

    } catch (error) {

        console.error(
            "Unable to read movie progress:",
            error
        );

        return {};

    }

}


/* =========================================
   SAVE PROGRESS
========================================= */

function saveMovieProgress(
    movieId,
    currentTime,
    duration
) {

    const progress =
        getMovieProgress();

    progress[movieId] = {

        currentTime:
            currentTime,

        duration:
            duration,

        updatedAt:
            Date.now()

    };

    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
    );

    renderContinueWatching();

}


/* =========================================
   REMOVE PROGRESS
========================================= */

function removeMovieProgress(
    movieId
) {

    const progress =
        getMovieProgress();

    delete progress[movieId];

    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
    );

    renderContinueWatching();

}


/* =========================================
   RENDER CONTINUE WATCHING
========================================= */

function renderContinueWatching() {

    const section =
        document.getElementById(
            "continueSection"
        );

    const container =
        document.getElementById(
            "continueMovies"
        );

    if (!section || !container) {
        return;
    }


    const progress =
        getMovieProgress();


    const entries =
        Object.entries(progress)
            .sort(
                (
                    [, a],
                    [, b]
                ) =>
                    b.updatedAt -
                    a.updatedAt
            );


    if (entries.length === 0) {

        section.style.display =
            "none";

        return;

    }


    section.style.display =
        "";


    container.innerHTML = "";


    entries.forEach(
        ([movieId, data]) => {

            const movie =
                movies.find(
                    item =>
                        Number(item.id) ===
                        Number(movieId)
                );

            if (!movie) {
                return;
            }


            const percent =
                data.duration > 0
                    ? Math.min(
                        100,
                        (
                            data.currentTime /
                            data.duration
                        ) * 100
                    )
                    : 0;


            const card =
                document.createElement(
                    "article"
                );

            card.className =
                "continue-card";

            card.dataset.movieId =
                movie.id;


            card.innerHTML = `

                <div class="continue-poster">

                    <img
                        src="${movie.poster}"
                        alt="${movie.title}"
                        loading="lazy"
                    >

                    <button
                        class="continue-play"
                        data-action="continue-play"
                    >
                        ▶
                    </button>

                    <button
                        class="continue-remove"
                        data-action="remove-progress"
                        aria-label="Remove"
                    >
                        ✕
                    </button>

                    <div class="continue-progress">

                        <span
                            style="width: ${percent}%"
                        ></span>

                    </div>

                </div>

                <div class="continue-info">

                    <h3>
                        ${movie.title}
                    </h3>

                    <div class="continue-meta">

                        <span>
                            ${movie.year}
                        </span>

                        <span>
                            ${movie.genre}
                        </span>

                    </div>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================
   CARD CLICK
========================================= */

document.addEventListener(
    "click",
    event => {

        const playButton =
            event.target.closest(
                "[data-action='continue-play']"
            );

        if (playButton) {

            const card =
                playButton.closest(
                    ".continue-card"
                );

            if (!card) {
                return;
            }

            const movie =
                movies.find(
                    item =>
                        Number(item.id) ===
                        Number(
                            card.dataset.movieId
                        )
                );

            if (movie) {

                openMovie(movie);

            }

            return;

        }


        const removeButton =
            event.target.closest(
                "[data-action='remove-progress']"
            );

        if (removeButton) {

            const card =
                removeButton.closest(
                    ".continue-card"
                );

            if (!card) {
                return;
            }

            removeMovieProgress(
                card.dataset.movieId
            );

        }

    }
);


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderContinueWatching();

    }
);