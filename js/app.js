/* =========================================
   MOVIESTREAM
   MAIN APP
========================================= */


const trendingContainer =
    document.getElementById(
        "trendingMovies"
    );


const popularContainer =
    document.getElementById(
        "popularMovies"
    );


const seriesContainer =
    document.getElementById(
        "seriesMovies"
    );


const navbar =
    document.getElementById(
        "navbar"
    );


/* =========================================
   CREATE MOVIE CARD
========================================= */

function createMovieCard(movie) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "movie-card";


    card.dataset.movieId =
        movie.id;


    card.innerHTML = `

        <img
            class="movie-poster"
            src="${movie.poster}"
            alt="${movie.title}"
            loading="lazy"
        >

        <div class="movie-overlay">

            <button
                class="play-circle"
                data-action="play"
                aria-label="Play ${movie.title}"
            >
                ▶
            </button>

        </div>

        <div class="movie-info">

            <h3 class="movie-title">
                ${movie.title}
            </h3>

            <div class="movie-meta">

                <span>
                    ${movie.year}
                </span>

                <span>
                    ${movie.genre}
                </span>

                <span class="movie-rating">
                    ★ ${movie.rating}
                </span>

            </div>

        </div>

    `;


    return card;

}


/* =========================================
   RENDER MOVIES
========================================= */

function renderMovies(
    container,
    movieList
) {

    if (!container) {
        return;
    }


    container.innerHTML = "";


    movieList.forEach(
        movie => {

            container.appendChild(
                createMovieCard(movie)
            );

        }
    );

}


/* =========================================
   RENDER ALL
========================================= */

function renderAllMovies() {

    renderMovies(
        trendingContainer,
        movies.slice(0, 5)
    );


    renderMovies(
        popularContainer,
        movies.slice(5, 10)
    );


    renderMovies(
        seriesContainer,
        movies.filter(
            movie =>
                movie.type ===
                "series"
        )
    );

}


/* =========================================
   MOVIES LOADED
========================================= */

document.addEventListener(
    "moviesLoaded",
    () => {

        renderAllMovies();

        console.log(
            "MovieStream UI updated with real TMDB data."
        );

    }
);


/* =========================================
   NAVBAR SCROLL
========================================= */

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 50
        ) {

            navbar?.classList.add(
                "scrolled"
            );

        } else {

            navbar?.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================
   PLAY MOVIE
========================================= */

document.addEventListener(
    "click",
    event => {

        const playButton =
            event.target.closest(
                "[data-action='play']"
            );


        if (!playButton) {
            return;
        }


        const card =
            playButton.closest(
                ".movie-card"
            );


        if (!card) {
            return;
        }


        const movieId =
            Number(
                card.dataset.movieId
            );


        const movie =
            movies.find(
                item =>
                    item.id === movieId
            );


        if (!movie) {
            return;
        }


        openMovie(movie);

    }
);