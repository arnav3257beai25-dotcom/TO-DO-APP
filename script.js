const API_KEY = "e5741da1e618cf3fa253492791063450";

const BASE_URL = "https://api.themoviedb.org/3";

const IMAGE = "https://image.tmdb.org/t/p/w500";


const mainContainer = document.getElementById("mainContainer");
getMovies()
async function getMovies() {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data=await response.json();
    console.log(data.results)
    displayMovie(data.results)
}
function displayMovie(movies){
    movies.forEach(movie=>{
        const card=document.createElement("div");
        const poster=IMAGE + movie.poster_path
        card.innerHTML=`
        <img src="${poster}"/>
        `
        mainContainer.appendChild(card)
    });
}