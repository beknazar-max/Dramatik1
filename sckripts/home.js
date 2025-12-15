const BASE_URL = 'https://api.themoviedb.org/3'
const img_url = 'https://image.tmdb.org/t/p/original'
const api_key = 'api_key=2fa8f297328a4293f06805fe0c1b915d'

const endpoint = {
    no_playing: "/movie/now_playing",
    0: "/trending/movie/week",
    1: "/movie/top_rated",
    2: "/movie/upcoming",
    3: "/movie/top_rated",
}

function fetchFilms(endpoint) {
    return fetch(BASE_URL + endpoint + '?language=ru&' + api_key)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            return data
        })
}

const divBox = document.querySelector(".movies-no-playing")
const buttons = document.querySelectorAll(".buttons button")
const recommendedMovies = document.querySelector('.recommended-movies')

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', () => {
        console.log(i);
        buttons.forEach(btn => {
            btn.classList.remove('active');
        })
        buttons[i].classList.add('active');
        fetchFilms(endpoint[i]).then(movies => {
            console.log(movies);
            renderMovies(recommendedMovies, movies.results)
        });
        
    })
}

fetchFilms(endpoint.no_playing).then(d => {
    renderMovies(divBox, d.results)
})

function renderMovies(box, films) {
    box.innerHTML = ""
    for (const movie of films) {
        box.innerHTML += `
        <div>
            <img src="${img_url}${movie.poster_path}" alt="" />
            <div>
            <h3>${movie.title}</h3>
            <p>${movie.release_date}</p>
            <img src="../images/imdb.svg" alt=""/>
            <span>${movie.vote_average.toFixed(1)}</span>
            </div>
        </div>
        `
    }
}