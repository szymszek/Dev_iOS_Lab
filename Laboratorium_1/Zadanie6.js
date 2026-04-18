const movies = [
  { title: "Arrival", category: "sci-fi", rating: 8.1, watched: true },
  { title: "Whiplash", category: "drama", rating: 8.5, watched: false },
  { title: "Dune", category: "sci-fi", rating: 8.0, watched: false },
  { title: "Inside Out", category: "animation", rating: 8.1, watched: true }
];

const unwatched = movies.filter(movie => !movie.watched);

const topRated = movies.filter(movie => movie.rating > 8.0);

const topTitles = topRated.map(movie => movie.title);

console.log("=== RAPORT FILMÓW ===");

console.log("\nNieobejrzane filmy:");
unwatched.forEach(movie => console.log("- " + movie.title));

console.log("\nFilmy z oceną > 8.0:");
topRated.forEach(movie => 
  console.log(`- ${movie.title} (${movie.rating})`)
);

console.log("\nSame tytuły najlepszych filmów:");
console.log(topTitles);

function getRecommendedMovies(list) {
  return list
    .filter(movie => !movie.watched && movie.rating >= 8)
    .map(movie => movie.title);
}

const recommended = getRecommendedMovies(movies);

console.log("\nPolecane do obejrzenia:");
console.log(recommended);