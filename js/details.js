/* =========================================
   MOVIESTREAM
   MOVIE DETAILS SYSTEM
========================================= */

function createDetailsModal() {

    if (document.getElementById("detailsModal")) {
        return;
    }

    const modal = document.createElement("div");

    modal.id = "detailsModal";
    modal.className = "details-modal";

    modal.innerHTML = `

        <div class="details-backdrop"></div>

        <div class="details-container">

            <button
                class="details-close"
                id="detailsClose"
            >
                ✕
            </button>

            <div
                class="details-cover"
                id="detailsCover"
            ></div>

            <div class="details-content">

                <span
                    class="details-type"
                    id="detailsType"
                >
                    MOVIE
                </span>

                <h2 id="detailsTitle">
                    Movie Title
                </h2>

                <div
                    class="details-meta"
                    id="detailsMeta"
                ></div>

                <p
                    class="details-description"
                    id="detailsDescription"
                ></p>

                <div class="details-actions">

                    <button
                        class="details-play"
                        id="detailsPlay"
                    >
                        ▶ Play Now
                    </button>

                    <button
                        class="details-list"
                        id="detailsList"
                    >
                        ♡ My List
                    </button>

                </div>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    document
        .getElementById("detailsClose")
        .addEventListener(
            "click",
            closeDetails
        );

    modal
        .querySelector(".details-backdrop")
        .addEventListener(
            "click",
            closeDetails
        );

}


/* =========================================
   OPEN DETAILS
========================================= */

function openDetails(movie) {

    createDetailsModal();

    const modal =
        document.getElementById(
            "detailsModal"
        );

    document.getElementById(
        "detailsCover"
    ).style.backgroundImage =
        `url("${movie.poster}")`;

    document.getElementById(
        "detailsTitle"
    ).textContent =
        movie.title;

    document.getElementById(
        "detailsType"
    ).textContent =
        movie.type === "series"
            ? "TV SERIES"
            : "MOVIE";

    document.getElementById(
        "detailsMeta"
    ).innerHTML = `

        <span>★ ${movie.rating}</span>
        <span>${movie.year}</span>
        <span>${movie.duration}</span>
        <span>${movie.genre}</span>
        <span>${movie.quality}</span>

    `;

    document.getElementById(
        "detailsDescription"
    ).textContent =
        movie.description;


    const play =
        document.getElementById(
            "detailsPlay"
        );

    play.onclick = () => {

        closeDetails();

        openMovie(movie);

    };


    const list =
        document.getElementById(
            "detailsList"
        );

    list.onclick = () => {

        toggleWatchlist(movie);

        updateDetailsListButton(
            movie
        );

    };


    updateDetailsListButton(
        movie
    );

    modal.classList.add(
        "active"
    );

    document.body.classList.add(
        "details-open"
    );

}


/* =========================================
   WATCHLIST BUTTON
========================================= */

function updateDetailsListButton(movie) {

    const button =
        document.getElementById(
            "detailsList"
        );

    if (!button) {
        return;
    }

    if (
        typeof isInWatchlist ===
        "function" &&
        isInWatchlist(movie.id)
    ) {

        button.innerHTML =
            "♥ Added";

        button.classList.add(
            "saved"
        );

    } else {

        button.innerHTML =
            "♡ My List";

        button.classList.remove(
            "saved"
        );

    }

}


/* =========================================
   CLOSE DETAILS
========================================= */

function closeDetails() {

    const modal =
        document.getElementById(
            "detailsModal"
        );

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "details-open"
    );

}


/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
    "keydown",
    event => {

        const modal =
            document.getElementById(
                "detailsModal"
            );

        if (
            event.key === "Escape" &&
            modal?.classList.contains(
                "active"
            )
        ) {

            closeDetails();

        }

    }
);