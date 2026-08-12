/* =========================================
   MOVIESTREAM
   PREMIUM VIDEO PLAYER
========================================= */

let currentMovie = null;


/* =========================================
   CREATE PLAYER MODAL
========================================= */

function createPlayerModal() {

    if (document.getElementById("playerModal")) {
        return;
    }

    const modal =
        document.createElement("div");

    modal.id = "playerModal";

    modal.className = "player-modal";

    modal.innerHTML = `

        <div class="player-backdrop"></div>

        <div class="player-container">

            <button
                class="player-close"
                id="playerClose"
                aria-label="Close player"
            >
                ✕
            </button>

            <div class="video-wrapper">

                <video
                    id="movieVideo"
                    class="movie-video"
                    preload="metadata"
                ></video>
                <iframe
                    id="trailerFrame"
                    class="trailer-frame"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowfullscreen
                ></iframe>
                <div
                    class="video-message"
                    id="videoMessage"
                >
                    <div class="video-message-icon">
                        ▶
                    </div>

                    <h3>
                        Streaming Ready
                    </h3>

                    <p>
                        Connect your licensed streaming
                        source to start watching.
                    </p>
                </div>

                <div class="video-loading" id="videoLoading">
                    Loading...
                </div>

                <div class="video-controls" id="videoControls">

                    <div class="progress-area">

                        <input
                            type="range"
                            id="videoProgress"
                            min="0"
                            max="100"
                            value="0"
                            step="0.1"
                        >

                    </div>

                    <div class="controls-row">

                        <div class="controls-left">

                            <button
                                id="playPauseBtn"
                                class="control-btn"
                            >
                                ▶
                            </button>

                            <button
                                id="muteBtn"
                                class="control-btn"
                            >
                                🔊
                            </button>

                            <span
                                class="time-display"
                                id="timeDisplay"
                            >
                                00:00 / 00:00
                            </span>

                        </div>

                        <div class="controls-right">

                            <button
                                id="fullscreenBtn"
                                class="control-btn"
                            >
                                ⛶
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            <!-- MOVIE DETAILS -->

            <div class="player-info">

                <div class="player-title-row">

                    <div>

                        <span
                            class="player-label"
                            id="playerType"
                        >
                            MOVIE
                        </span>

                        <h2 id="playerTitle">
                            Movie Title
                        </h2>

                    </div>

                    <button
                        class="watchlist-btn"
                        id="watchlistBtn"
                    >
                        ♡
                        <span>
                            My List
                        </span>
                    </button>

                </div>

                <div class="player-meta">

                    <span id="playerRating">
                        ★ 0.0
                    </span>

                    <span id="playerYear">
                        2026
                    </span>

                    <span id="playerDuration">
                        2h
                    </span>

                    <span id="playerGenre">
                        Action
                    </span>

                    <span id="playerQuality">
                        HD
                    </span>

                </div>

                <p
                    class="player-description"
                    id="playerDescription"
                >
                </p>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    setupPlayerControls();
}


/* =========================================
   OPEN PLAYER
========================================= */

function openMovie(movie) {

    currentMovie = movie;

    createPlayerModal();

    const modal =
        document.getElementById(
            "playerModal"
        );

    const video =
        document.getElementById(
            "movieVideo"
        );
    
    const trailerFrame =
    document.getElementById(
        "trailerFrame"
    );

    const title =
        document.getElementById(
            "playerTitle"
        );

    const type =
        document.getElementById(
            "playerType"
        );

    const rating =
        document.getElementById(
            "playerRating"
        );

    const year =
        document.getElementById(
            "playerYear"
        );

    const duration =
        document.getElementById(
            "playerDuration"
        );

    const genre =
        document.getElementById(
            "playerGenre"
        );

    const quality =
        document.getElementById(
            "playerQuality"
        );

    const description =
        document.getElementById(
            "playerDescription"
        );

    title.textContent =
        movie.title;

    type.textContent =
        movie.type === "series"
            ? "TV SERIES"
            : "MOVIE";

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

   

    modal.classList.add("active");

    document.body.classList.add(
        "player-open"
    );

    /*
       Check whether a licensed
       streaming URL exists.
    */

    if (
        movie.video &&
        !movie.video.includes(
            "YOUR_LICENSED_STREAMING_URL_HERE"
        )
    ) {

        video.src =
            movie.video;

        video.style.display =
            "block";

        document
            .getElementById("videoMessage")
            .style.display =
            "none";

        video.load();
        /* =========================================
   RESUME WATCHING
========================================= */

if (
    typeof getMovieProgress ===
    "function"
) {

    const savedProgress =
        getMovieProgress();

    const saved =
        savedProgress[
            movie.id
        ];

    if (saved) {

        video.addEventListener(
            "loadedmetadata",
            () => {

                if (
                    saved.currentTime > 0 &&
                    saved.currentTime <
                    video.duration - 5
                ) {

                    video.currentTime =
                        saved.currentTime;

                }

            },
            {
                once: true
            }
        );

    }

}

    } else {

        video.removeAttribute(
            "src"
        );

        video.style.display =
            "none";

        document
            .getElementById("videoMessage")
            .style.display =
            "flex";

    }
}


/* =========================================
   CLOSE PLAYER
========================================= */

function closePlayer() {

    const modal =
        document.getElementById(
            "playerModal"
        );

    if (!modal) {
        return;
    }

    const video =
        document.getElementById(
            "movieVideo"
        );

    if (video) {

        video.pause();

        video.removeAttribute(
            "src"
        );

        video.load();

    }

    modal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "player-open"
    );

    currentMovie = null;
}


/* =========================================
   PLAYER CONTROLS
========================================= */

function setupPlayerControls() {

    const close =
        document.getElementById(
            "playerClose"
        );

    const modal =
        document.getElementById(
            "playerModal"
        );

    const video =
        document.getElementById(
            "movieVideo"
        );

    const playPause =
        document.getElementById(
            "playPauseBtn"
        );

    const mute =
        document.getElementById(
            "muteBtn"
        );

    const fullscreen =
        document.getElementById(
            "fullscreenBtn"
        );

    const progress =
        document.getElementById(
            "videoProgress"
        );

    const time =
        document.getElementById(
            "timeDisplay"
        );


    /* Close */

    close.addEventListener(
        "click",
        closePlayer
    );


    /* Backdrop */

    modal
        .querySelector(
            ".player-backdrop"
        )
        .addEventListener(
            "click",
            closePlayer
        );


    /* Play / Pause */

    playPause.addEventListener(
        "click",
        () => {

            if (video.paused) {

                video.play();

            } else {

                video.pause();

            }

        }
    );


    /* Video click */

    video.addEventListener(
        "click",
        () => {

            if (video.paused) {

                video.play();

            } else {

                video.pause();

            }

        }
    );


    /* Play state */

    video.addEventListener(
        "play",
        () => {

            playPause.textContent =
                "❚❚";

        }
    );

    video.addEventListener(
        "pause",
        () => {

            playPause.textContent =
                "▶";

        }
    );


    /* Mute */

    mute.addEventListener(
        "click",
        () => {

            video.muted =
                !video.muted;

            mute.textContent =
                video.muted
                    ? "🔇"
                    : "🔊";

        }
    );


    /* Progress */

    video.addEventListener(
        "timeupdate",
        () => {

            if (
                !video.duration ||
                Number.isNaN(
                    video.duration
                )
            ) {
                return;
            }

            progress.value =
                (
                    video.currentTime /
                    video.duration
                ) * 100;

            time.textContent =
                `${formatTime(
                    video.currentTime
                )} / ${formatTime(
                    video.duration
                )}`;

        }
    );

    /* =========================================
   SAVE WATCH PROGRESS
========================================= */

video.addEventListener(
    "timeupdate",
    () => {

        if (
            !currentMovie ||
            !video.duration ||
            Number.isNaN(video.duration)
        ) {
            return;
        }

        if (
            typeof saveMovieProgress ===
            "function"
        ) {

            saveMovieProgress(
                currentMovie.id,
                video.currentTime,
                video.duration
            );

        }

    }
);


/* =========================================
   REMOVE WHEN FINISHED
========================================= */

video.addEventListener(
    "ended",
    () => {

        if (
            !currentMovie
        ) {
            return;
        }

        if (
            typeof removeMovieProgress ===
            "function"
        ) {

            removeMovieProgress(
                currentMovie.id
            );

        }

    }
);
    progress.addEventListener(
        "input",
        () => {

            if (!video.duration) {
                return;
            }

            video.currentTime =
                (
                    progress.value /
                    100
                ) * video.duration;

        }
    );


    /* Fullscreen */

    fullscreen.addEventListener(
        "click",
        () => {

            const wrapper =
                document.querySelector(
                    ".video-wrapper"
                );

            if (
                document.fullscreenElement
            ) {

                document.exitFullscreen();

            } else if (
                wrapper.requestFullscreen
            ) {

                wrapper.requestFullscreen();

            }

        }
    );


    /* Keyboard controls */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !modal.classList.contains(
                    "active"
                )
            ) {
                return;
            }

            if (
                event.key === "Escape"
            ) {

                closePlayer();

            }

            if (
                event.code === "Space"
            ) {

                event.preventDefault();

                if (video.paused) {

                    video.play();

                } else {

                    video.pause();

                }

            }

        }
    );


    /* Video error */

    video.addEventListener(
        "error",
        () => {

            const message =
                document.getElementById(
                    "videoMessage"
                );

            message.style.display =
                "flex";

            message.querySelector(
                "h3"
            ).textContent =
                "Unable to play video";

            message.querySelector(
                "p"
            ).textContent =
                "Please check your licensed streaming source.";

        }
    );
}


/* =========================================
   FORMAT TIME
========================================= */

function formatTime(seconds) {

    if (
        !seconds ||
        Number.isNaN(seconds)
    ) {
        return "00:00";
    }

    const minutes =
        Math.floor(
            seconds / 60
        );

    const remainingSeconds =
        Math.floor(
            seconds % 60
        );

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}