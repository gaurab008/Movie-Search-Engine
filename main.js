const input = document.getElementById("searchBox");
const button = document.getElementById("searchButton");
const movieVisuals = document.getElementById("movieVisuals");
const errorMessage = document.getElementById("errorMessage");
const API_KEY = "238348c4";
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
        if(!response.ok){
            throw new Error("Failed to fetch movie data");
        }
        const data = await response.json();
    
        if(data.Response === "False"){
            errorMessage.textContent = data.Error;
            return;
        }
        displayMovies(data.Search)
    }
    catch(error){
        errorMessage.textContent ="Something went wrong. please try again";
        console.log("Error:",error);
    }
}
function displayMovies(movies){
    movies.forEach(movie => {
        const movieCard = document.createElement("movieDetails");
        movieCard.classList.add("movie-card");
        
        const poster = document.createElement("img");
        poster.src = movie.Poster !== "N/A"
        ? movie.Poster : "https://placehold.co/200x300?text=No+Poster";
        poster.alt = `${movie.Title}poster`;
        
        const title = document.createElement("h2");
        title.textContent = movie.Title;
        
        const year = document.createElement("p");
        year.textContent = `Year: ${movie.Year}`;
        
        const overview = document.createElement("p");
        overview.textContent =``;
        
        movieCard.appendChild(poster);
        movieCard.appendChild(title);
        movieCard.appendChild(year);
        movieCard.appendChild(overview);
        
        movieVisuals.appendChild(movieCard);
        // console.log(movie);

        fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&plot=short&apikey=${API_KEY}`)

        .then(response => response.json())

        .then(details =>{
            if(details.Response === 'True'){
                overview.textContent = details.Plot;
            }
            else {

                overview.textContent = "Overview unavailable.";

            }

        })

        .catch(error => {

            overview.textContent = "Could not load movie overview.";

            console.error(error);

        });

    });
}

input.addEventListener("keypress",function(event){
    if(event.key === "Enter"){
        searchMovies();
    }
})