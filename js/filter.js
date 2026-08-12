/* =========================================
   MOVIESTREAM
   GENRE FILTER
========================================= */

const browseContainer =
    document.getElementById(
        "browseMovies"
    );

const filterButtons =
    document.querySelectorAll(
        ".genre-btn"
    );


/* =========================================
   RENDER
========================================= */

function renderBrowseMovies(
    genre = "all"
) {

    if (!browseContainer) {
        return;
    }

    let filteredMovies;


    if (genre === "all") {

        filteredMovies =
            movies;

    } else {

        filteredMovies =
            movies.filter(
                movie =>
                    movie.genre
                        .toLowerCase()
                        .includes(
                            genre.toLowerCase()
                        )
            );

    }


    browseContainer.innerHTML = "";


    if (
        filteredMovies.length === 0
    ) {

        browseContainer.innerHTML = `

            <div class="browse-empty">

                <span>🎬</span>

                <h3>
                    No movies found
                </h3>

                <p>
                    Try another genre.
                </p>

            </div>

        `;

        return;
    }


    filteredMovies.forEach(
        movie => {

            browseContainer.appendChild(
                createMovieCard(movie)
            );

        }
    );

}


/* =========================================
   FILTER CLICK
========================================= */

filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(
                    item =>
                        item.classList.remove(
                            "active"
                        )
                );

                button.classList.add(
                    "active"
                );

                const genre =
                    button.dataset.genre;

                renderBrowseMovies(
                    genre
                );

            }
        );

    }
);


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderBrowseMovies();

    }
);