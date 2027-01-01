const input = document.getElementById("searchBox");
const button = document.getElementById("searchButton");
const movieVisuals = document.getElementById("movieVisuals");
const errorMessage = document.getElementById("errorMessage");
const API_Key = "238348c4";
button.addEventListener('click', searchMovies);

async function searchMovies() {
    const movieName = input.value.trim();
    movieVisuals.innerHTML = "";
    errorMessage.innerHTML = "";

    if(movieName === "") {
        errorMessage.textContent = "Please enter a movie name.";
        return;
    }
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
        );
    }
    catch(error){
        console.log(error);
    }
    if(!response.ok){
        throw new Error("Failed to fetch movie data");
    }
    const data = await response.json();

    if(data.Response === "False"){
        errorMessage.textContent = data.Error;
        return;
    }
}