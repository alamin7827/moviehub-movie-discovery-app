
const params = new URLSearchParams(location.search); //ekane js theke url href parameter k access korchi
const imdbID = params.get("id");
const movieDetail = document.querySelector(".movie-detail")

if (imdbID) {
    searchMovie(imdbID.trim());
}



async function searchMovie(imdbID) {
    let responce = await fetch(`https://www.omdbapi.com/?apikey=c914685d&i=${imdbID}&plot=full`);
    let data = await responce.json();
    // console.log(data);
    displayMovie(data)

}


function displayMovie(data) {
movieDetail.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-8 md:gap-12 p-6 md:p-10 bg-[#11131b] rounded-3xl border border-white/10 shadow-2xl">

        <!-- Movie Poster -->
        <div class="w-full">
            <div class="overflow-hidden rounded-2xl border border-white/10 shadow-xl bg-[#1b1e29]">
                <img
                    src="${data.Poster}"
                    alt="${data.Title}"
                    class="w-full aspect-[2/3] object-cover hover:scale-105 transition duration-500"
                >
            </div>

            <a
                href="https://www.imdb.com/title/${data.imdbID}"
                target="_blank"
                class="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-4 text-sm font-bold text-black transition hover:bg-yellow-400 hover:-translate-y-1"
            >
                View on IMDb
                <span>↗</span>
            </a>
        </div>

        <!-- Movie Information -->
        <div class="flex flex-col gap-8">

            <!-- Title and Rating -->
            <div>
                <p class="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                    Movie Details
                </p>

                <h2 class="text-3xl md:text-5xl font-black leading-tight tracking-tight text-white">
                    ${data.Title}
                </h2>

                <div class="mt-5 flex flex-wrap items-center gap-3">
                    <span class="flex items-center gap-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 text-sm font-bold text-yellow-400">
                        IMDb ${data.imdbRating}/10
                    </span>

                    <span class="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                        ${data.Year}
                    </span>
                </div>
            </div>

            <!-- Movie Meta Information -->
            <div class="flex flex-wrap gap-3">

                <p class="rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
                    ${data.Released}
                </p>

                <p class="rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
                    ${data.Rated}
                </p>

                <p class="rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
                    ${data.Runtime}
                </p>

                <p class="rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
                    ${data.Genre}
                </p>

            </div>

            <!-- Plot Overview -->
            <div class="border-t border-white/10 pt-7">

                <h3 class="mb-4 flex items-center gap-3 text-lg font-bold text-white">
                    <span class="h-6 w-1 rounded-full bg-red-500"></span>
                    Plot Overview
                </h3>

                <p class="text-sm leading-8 text-gray-400 md:text-base">
                    ${data.Plot}
                </p>

            </div>

            <!-- Director and Writer -->
            <div class="grid grid-cols-1 gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">

                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                        Director
                    </p>

                    <p class="text-sm font-semibold leading-7 text-gray-200">
                        ${data.Director}
                    </p>
                </div>

                <div class="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                        Writer
                    </p>

                    <p class="text-sm font-semibold leading-7 text-gray-200">
                        ${data.Writer}
                    </p>
                </div>

            </div>

            <!-- Actors -->
            <div class="border-t border-white/10 pt-7">

                <p class="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                    Cast & Actors
                </p>

                <p class="text-sm leading-7 text-gray-300">
                    ${data.Actors}
                </p>

            </div>

            <!-- Language and Country -->
            <div class="grid grid-cols-1 gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">

                <div>
                    <p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                        Language
                    </p>

                    <p class="text-sm text-gray-300">
                        ${data.Language}
                    </p>
                </div>

                <div>
                    <p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                        Country
                    </p>

                    <p class="text-sm text-gray-300">
                        ${data.Country}
                    </p>
                </div>

            </div>

        </div>

    </div>
`;


}