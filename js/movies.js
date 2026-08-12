/* =========================================
   MOVIESTREAM
   TMDB MOVIE DATABASE
========================================= */

let movies = [];


/* =========================================
   GENRE MAP
========================================= */

const genreMap = {

    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western"

};


/* =========================================
   CREATE MOVIE OBJECT
========================================= */

function convertMovie(movie) {

    const title =
        movie.title ||
        movie.name ||
        "Unknown";


    const year =
        (
            movie.release_date ||
            movie.first_air_date ||
            ""
        ).slice(0, 4);


    const genres =
        movie.genre_ids
            ?.map(
                id => genreMap[id]
            )
            .filter(Boolean)
            .slice(0, 2)
            .join(" • ") ||
        "Movie";


    return {

        id:
            movie.id,

        title:
            title,

        year:
            year || "N/A",

        duration:
            "—",

        rating:
            Number(
                movie.vote_average || 0
            ).toFixed(1),

        genre:
            genres,

        type:
            movie.media_type === "tv"
                ? "series"
                : "movie",

        quality:
            "HD",

        poster:
            movie.poster_path
                ? getPosterUrl(
                    movie.poster_path,
                    "w500"
                )
                : "",

        backdrop:
            movie.backdrop_path
                ? getPosterUrl(
                    movie.backdrop_path,
                    "original"
                )
                : "",

        description:
            movie.overview ||
            "No description available.",

        video:
            null

    };

}


/* =========================================
   LOAD TMDB DATA
========================================= */

async function loadMovies() {

    try {

        console.log(
            "Loading real movies from TMDB..."
        );

        const [
            trendingResponse,
            popularResponse,
            seriesResponse
        ] = await Promise.all([

            tmdbFetch(
                "/trending/movie/week?language=en-US"
            ),

            tmdbFetch(
                "/movie/popular?language=en-US&page=1"
            ),

            tmdbFetch(
                "/tv/popular?language=en-US&page=1"
            )

        ]);


        const trending =
            trendingResponse.results
                .slice(0, 5)
                .map(movie => ({
                    ...movie,
                    media_type: "movie"
                }));


        const popular =
            popularResponse.results
                .slice(0, 5)
                .map(movie => ({
                    ...movie,
                    media_type: "movie"
                }));


        const series =
            seriesResponse.results
                .slice(0, 5)
                .map(movie => ({
                    ...movie,
                    media_type: "tv"
                }));


        const allMovies = [
            ...trending,
            ...popular,
            ...series
        ];


        /*
         ========================================
         GET OFFICIAL TRAILER
         ========================================
        */

        const moviesWithTrailers =
            await Promise.all(

                allMovies.map(
                    async movie => {

                        try {

                            const videoData =
                                await tmdbFetch(
                                    movie.media_type === "tv"
                                        ? `/tv/${movie.id}/videos?language=en-US`
                                        : `/movie/${movie.id}/videos?language=en-US`
                                );


                            const trailer =
                                videoData.results?.find(
                                    video =>
                                        video.site === "YouTube" &&
                                        video.type === "Trailer" &&
                                        video.official === true
                                )
                                ||
                                videoData.results?.find(
                                    video =>
                                        video.site === "YouTube" &&
                                        video.type === "Trailer"
                                );


                            return {

                                ...movie,

                                trailerKey:
                                    trailer?.key || null

                            };

                        } catch {

                            return {

                                ...movie,

                                trailerKey: null

                            };

                        }

                    }
                )

            );


        movies =
            moviesWithTrailers.map(
                convertMovie
            );


        /*
         ========================================
         KEEP TRAILER KEY
         ========================================
        */

        movies =
            movies.map(
                (movie, index) => ({

                    ...movie,

                    trailerKey:
                        moviesWithTrailers[index]
                            ?.trailerKey || null

                })
            );


        console.log(
            "Real movies + trailers loaded:",
            movies
        );


        document.dispatchEvent(
            new CustomEvent(
                "moviesLoaded"
            )
        );


    } catch (error) {

        console.error(
            "Failed to load TMDB movies:",
            error
        );

    }

}


/* =========================================
   START
========================================= */

loadMovies();