/* =========================================
   MOVIESTREAM
   SEARCH SYSTEM
========================================= */

const searchButton =
    document.getElementById(
        "searchBtn"
    );


/* =========================================
   CREATE SEARCH UI
========================================= */

function createSearchPanel() {

    if (
        document.getElementById(
            "searchPanel"
        )
    ) {
        return;
    }

    const panel =
        document.createElement("div");

    panel.id = "searchPanel";

    panel.className =
        "search-panel";

    panel.innerHTML = `

        <div class="search-backdrop"></div>

        <div class="search-box">

            <button
                class="search-close"
                id="searchClose"
            >
                ✕
            </button>

            <div class="search-input-wrapper">

                <span>
                    🔍
                </span>

                <input
                    type="search"
                    id="movieSearchInput"
                    placeholder="Search movies, series, genres..."
                    autocomplete="off"
                >

            </div>

            <div
                class="search-results"
                id="searchResults"
            >

                <div class="search-empty">

                    <span>
                        🔎
                    </span>

                    <p>
                        Start typing to search
                    </p>

                </div>

            </div>

        </div>
    `;

    document.body.appendChild(panel);


    const input =
        document.getElementById(
            "movieSearchInput"
        );

    const close =
        document.getElementById(
            "searchClose"
        );

    const backdrop =
        panel.querySelector(
            ".search-backdrop"
        );


    input.addEventListener(
        "input",
        () => {

            searchMovies(
                input.value
            );

        }
    );


    close.addEventListener(
        "click",
        closeSearch
    );


    backdrop.addEventListener(
        "click",
        closeSearch
    );

}


/* =========================================
   OPEN SEARCH
========================================= */

function openSearch() {

    createSearchPanel();

    const panel =
        document.getElementById(
            "searchPanel"
        );

    const input =
        document.getElementById(
            "movieSearchInput"
        );

    panel.classList.add(
        "active"
    );

    document.body.classList.add(
        "search-open"
    );

    setTimeout(
        () => input.focus(),
        100
    );

}


/* =========================================
   CLOSE SEARCH
========================================= */

function closeSearch() {

    const panel =
        document.getElementById(
            "searchPanel"
        );

    if (!panel) {
        return;
    }

    panel.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "search-open"
    );

}


/* =========================================
   SEARCH MOVIES
========================================= */

function searchMovies(query) {

    const results =
        document.getElementById(
            "searchResults"
        );

    if (!results) {
        return;
    }

    const value =
        query.trim().toLowerCase();


    if (!value) {

        results.innerHTML = `

            <div class="search-empty">

                <span>
                    🔎
                </span>

                <p>
                    Start typing to search
                </p>

            </div>

        `;

        return;
    }


    const matches =
        movies.filter(
            movie => {

                return (

                    movie.title
                        .toLowerCase()
                        .includes(value)

                    ||

                    movie.genre
                        .toLowerCase()
                        .includes(value)

                    ||

                    String(movie.year)
                        .includes(value)

                    ||

                    movie.type
                        .toLowerCase()
                        .includes(value)

                );

            }
        );


    if (matches.length === 0) {

        results.innerHTML = `

            <div class="search-empty">

                <span>
                    😕
                </span>

                <h3>
                    No results found
                </h3>

                <p>
                    Try another movie or genre.
                </p>

            </div>

        `;

        return;
    }


    results.innerHTML = `

        <div class="search-count">
            ${matches.length}
            result${matches.length > 1 ? "s" : ""}
        </div>

        <div class="search-grid"></div>

    `;


    const grid =
        results.querySelector(
            ".search-grid"
        );


    matches.forEach(
        movie => {

            const card =
                createMovieCard(movie);

            grid.appendChild(card);

        }
    );

}


/* =========================================
   SEARCH BUTTON
========================================= */

if (searchButton) {

    searchButton.addEventListener(
        "click",
        openSearch
    );

}


/* =========================================
   KEYBOARD SHORTCUT
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "/" &&
            !["INPUT", "TEXTAREA"].includes(
                document.activeElement.tagName
            )
        ) {

            event.preventDefault();

            openSearch();

        }

        if (
            event.key === "Escape"
        ) {

            closeSearch();

        }

    }
);