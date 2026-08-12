const TMDB_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NzFmYjE4OWFmYWIzMmYwZGRkNjI4M2RhMmNiNzFhMyIsIm5iZiI6MTc4NjM2MzYwNy43MjMsInN1YiI6IjZhNzliZWQ3YWI0ZjQwMmQ2ZTk0ODcyOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Rq926UoVdWE9JgCdQbQD1WBoUQR16WewOdgFpc5BgVM";

const TMDB_BASE_URL =
    "https://api.themoviedb.org/3";


async function tmdbFetch(endpoint) {

    const response = await fetch(
        `${TMDB_BASE_URL}${endpoint}`,
        {
            method: "GET",

            headers: {
                accept: "application/json",

                Authorization:
                    `Bearer ${TMDB_TOKEN}`
            }
        }
    );


    if (!response.ok) {

        throw new Error(
            `TMDB API Error: ${response.status}`
        );

    }


    return response.json();

}


async function searchMovies(query) {

    return tmdbFetch(
        `/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`
    );

}


async function getMovieDetails(movieId) {

    return tmdbFetch(
        `/movie/${movieId}?language=en-US`
    );

}


function getPosterUrl(
    posterPath,
    size = "w500"
) {

    if (!posterPath) {
        return "";
    }

    return `https://image.tmdb.org/t/p/${size}${posterPath}`;

}
