
API = "http://www.omdbapi.com/?apikey=c914685d&s=avenger"

const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const hamburger = document.querySelector("#hamburger");
const options = document.querySelector("#options");


movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim();

    if (!query) {
        return;
    }

    // console.log(query)
    searchMovies(query);

})

async function searchMovies(movieName) {
    
    let responce = await fetch(`https://www.omdbapi.com/?apikey=c914685d&s=${encodeURIComponent(movieName)}`);
    let data = await responce.json();
    console.log(data);

    if (data.Response === "True") {
        displayMovies(data.Search); //bcz data ta amder object a dichhilo tar amra data er vitore duklam
    } else {
        movieHub.innerHTML = `<p>${data.Error}</p>`
    }

}

function displayMovies(movies) {
    movieHub.innerHTML = "";
    movies.forEach((movie) => {
        const div = document.createElement("div");
        div.dataset.imdbID = movie.imdbID;
        div.className = "movie-card"
        div.innerHTML =
            `<div>
            <div>
                <img src=${movie.Poster}
                    alt="Image Not Found!" width="200px">
            </div>
            <div>
                <p>${movie.Title}</p>
                <p>${movie.Year}</p>
            </div>
        </div>`

        movieHub.append(div);

    })

}

movieHub.addEventListener("click", (e) => {
    e.stopPropagation();
    const movieCard = e.target.closest(".movie-card")
    const imdbID = movieCard.dataset.imdbID;
    location.href = `movie-detail.html?id=${imdbID}` //different page a /file a jawa //movie id tate jeno chole jai 


})

hamburger.addEventListener("click", (e) => {
    e.stopPropagation();

    options.classList.toggle("hidden")

})

let keywords = ["adventure", "comedy", "horror", "space", "India", "interstellar", "avengers","action"];

async function randomMovies() {
    let randomkey = keywords[Math.floor(Math.random() * keywords.length)];
    let RandomMovie = await fetch(`http://www.omdbapi.com/?apikey=c914685d&s=${randomkey}`);
    let ranData = await RandomMovie.json();
    if (ranData.Response === "True") {
        displayMovies(ranData.Search);
    } else {
        randomMovies();
    }
}
randomMovies()



