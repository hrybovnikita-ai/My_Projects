const movies = [
    {
        title: "Guardians of the Galaxy",
        subtitle: "MARVEL STUDIOS",
        genre: "Action | Adventure | Sci-Fi",
        year: "2018",
        duration: "2h 8m",
        description: "Peter Quill and his fellow Guardians are hired by a powerful alien race, the Sovereign, to protect their precious batteries from invaders.",
        bg: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094", 
        poster: "https://m.media-amazon.com/images/M/MV5BNjM0NTc0NzItM2FlYS00YzEwLWE0YmUtNTA2ZWIzODc2OTgxXkEyXkFqcGdeQXVyNTgwNzIyNzg@._V1_SX300.jpg"
    },
    {
        title: "John Wick 4",
        subtitle: "LIONSGATE",
        genre: "Action | Thriller",
        year: "2023",
        duration: "2h 49m",
        description: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.",
        bg: "https://images.unsplash.com/photo-1458053688450-eef5d21d43b3?q=80&w=2073",
        poster: "https://m.media-amazon.com/images/M/MV5BMDExZGMyOTMtMDgyYi00NGIwLWJhMTEtOTdkZGFjNmZiMTEwXkEyXkFqcGdeQXVyMjM4NTM5NDY@._V1_SX300.jpg"
    },
    {
        title: "Spider-Man: No Way Home",
        subtitle: "MARVEL / SONY",
        genre: "Action | Fantasy",
        year: "2021",
        duration: "2h 28m",
        description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
        bg: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=2000",
        poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg"
    },
    {
        title: "Interstellar",
        subtitle: "LEGENDARY PICTURES",
        genre: "Sci-Fi | Drama",
        year: "2014",
        duration: "2h 49m",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        bg: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=2000",
        poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
    }
];


document.addEventListener("DOMContentLoaded", function() {
    

    const movieListContainer = document.getElementById("movie-list-container");
    const heroSection = document.getElementById("hero-section");
    const movieTitle = document.getElementById("movie-title");
    const movieDesc = document.getElementById("movie-desc");
    const movieSubtitle = document.getElementById("movie-subtitle");
    const movieGenre = document.getElementById("movie-genre");
    const movieYear = document.getElementById("movie-year");

 
    function renderMovies() {
        movies.forEach((movie, index) => {
            const card = document.createElement("div");
            card.classList.add("movie-card");
            card.innerHTML = `<img src="${movie.poster}" alt="${movie.title}">`;
            
           
            card.addEventListener("click", () => changeHero(index));
            
            movieListContainer.appendChild(card);
        });
    }

  
    function changeHero(index) {
        const movie = movies[index];
        heroSection.style.backgroundImage = `linear-gradient(to right, #000 0%, rgba(0,0,0,0.6) 50%, transparent 100%), url('${movie.bg}')`;
        

        const content = document.querySelector(".hero-content");
        content.style.opacity = 0; 
        
        setTimeout(() => {
            movieTitle.innerHTML = movie.title; 
            movieSubtitle.innerText = movie.subtitle;
            movieDesc.innerText = movie.description;
            movieGenre.innerText = movie.genre;
            movieYear.innerText = "📅 " + movie.year;
            
            content.style.opacity = 1;
        }, 300);
    }

 
    const modal = document.getElementById("loginModal");
    const openBtn = document.getElementById("openLogin");
    const closeBtn = document.getElementById("closeLogin");

    openBtn.addEventListener("click", () => {
        modal.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });


    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    
    renderMovies(); 
    changeHero(0);  
});