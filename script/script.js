const movies = [
  {
    title: "Inception",
    genre: "sci-fi",
    image: "https://c8.alamy.com/comp/2JKYD0T/movie-poster-inception-2010-2JKYD0T.jpg",
    desc: "A skilled thief enters dreams to steal secrets.",
    rating: "⭐ 8.8/10"
  },
  {
    title: "The Dark Knight",
    genre: "action",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    desc: "Batman faces the Joker in Gotham.",
    rating: "⭐ 9.0/10"
  },
  {
    title: "La La Land",
    genre: "romance",
    image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    desc: "A love story between a musician and an actress.",
    rating: "⭐ 8.0/10"
  },
  {
    title: "Toy Story 4",
    genre: "animation",
    image: "https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg",
    desc: "Woody and Buzz go on another adventure.",
    rating: "⭐ 7.8/10"
  },
  {
    title: "Get Out",
    genre: "horror",
    image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT6Hr-ZNlOyGfWOED_cHogpEHYv7-H4OZSy3nWlA2MvwbXivNdhkGWgWhScOenoRkknOMhm",
    desc: "A chilling horror about a sinister family secret.",
    rating: "⭐ 7.7/10"
  },
  {
    title: "Guardians of the Galaxy",
    genre: "comedy",
    image: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    desc: "A group of intergalactic misfits saves the galaxy.",
    rating: "⭐ 8.0/10"
  },
  {
    title: "Interstellar",
    genre: "sci-fi",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    desc: "A team travels through a wormhole to save humanity.",
    rating: "⭐ 8.6/10"
  },
  {
    title: "Titanic",
    genre: "romance",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    desc: "A tragic love story on the ill-fated ship.",
    rating: "⭐ 7.9/10"
  }
];

const grid = document.querySelector(".movie-grid");
const buttons = document.querySelectorAll(".genre-buttons button");

function showMovies(filter) {
  grid.innerHTML = "";
  const filtered = filter === "all" ? movies : movies.filter(m => m.genre === filter);
  filtered.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");
    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>${movie.desc}</p>
        <div class="rating">${movie.rating}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".genre-buttons .active").classList.remove("active");
    btn.classList.add("active");
    showMovies(btn.dataset.genre);
  });
});

showMovies("all");
