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
}