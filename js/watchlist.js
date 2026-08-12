/* =========================================
   MOVIESTREAM
   WATCHLIST SYSTEM
========================================= */

const WATCHLIST_KEY = "moviestream_watchlist";


/* =========================================
   GET WATCHLIST
========================================= */

function getWatchlist() {

    try {

        const saved =
            localStorage.getItem(
                WATCHLIST_KEY
            );

        return saved
            ? JSON.parse(saved)
            : [];

    } catch (error) {

        console.error(
            "Unable to read watchlist:",
            error
        );

        return [];

    }
}


/* =========================================
   SAVE WATCHLIST
========================================= */

function saveWatchlist(list) {

    localStorage.setItem(
        WATCHLIST_KEY,
        JSON.stringify(list)
    );

}


/* =========================================
   CHECK MOVIE
========================================= */

function isInWatchlist(movieId) {

    const list =
        getWatchlist();

    return list.includes(
        Number(movieId)
    );

}


/* =========================================
   ADD / REMOVE
========================================= */

function toggleWatchlist(movie) {

    let list =
        getWatchlist();

    const movieId =
        Number(movie.id);

    if (list.includes(movieId)) {

        list =
            list.filter(
                id => id !== movieId
            );

    } else {

        list.push(movieId);

    }

    saveWatchlist(list);

    updateWatchlistButton();

    renderMyList();

}


/* =========================================
   UPDATE PLAYER BUTTON
========================================= */

function updateWatchlistButton() {

    const button =
        document.getElementById(
            "watchlistBtn"
        );

    if (!button || !currentMovie) {
        return;
    }

    const saved =
        isInWatchlist(
            currentMovie.id
        );

    if (saved) {

        button.classList.add(
            "saved"
        );

        button.innerHTML = `
            ♥
            <span>
                Added to My List
            </span>
        `;

    } else {

        button.classList.remove(
            "saved"
        );

        button.innerHTML = `
            ♡
            <span>
                My List
            </span>
        `;

    }

}


/* =========================================
   PLAYER BUTTON CLICK
========================================= */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                "#watchlistBtn"
            );

        if (!button) {
            return;
        }

        if (!currentMovie) {
            return;
        }

        toggleWatchlist(
            currentMovie
        );

    }
);


/* =========================================
   RENDER MY LIST
========================================= */

function renderMyList() {

    const container =
        document.getElementById(
            "myListMovies"
        );

    if (!container) {
        return;
    }

    const list =
        getWatchlist();

    const savedMovies =
        movies.filter(
            movie =>
                list.includes(
                    Number(movie.id)
                )
        );


    /* Empty */

    if (savedMovies.length === 0) {

        container.innerHTML = `

            <div class="empty-list">

                <span>♡</span>

                <h3>
                    Your list is empty
                </h3>

                <p>
                    Add movies to your list
                    and they'll appear here.
                </p>

            </div>

        `;

        return;
    }


    /* Movies */

    container.innerHTML = "";

    savedMovies.forEach(
        movie => {

            container.appendChild(
                createMovieCard(movie)
            );

        }
    );

}


/* =========================================
   INITIALIZE WATCHLIST
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderMyList();

    }
);