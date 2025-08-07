// const API_KEY = "";
// const BASE_URL = "https://api.themoviedb.org/3";

// export const getPopularMovies = async () => {
//   const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
//   const data = await response.json();
//   return data.results;
// };

// export const searchMovies = async (query) => {
//   const response = await fetch(
//     `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
//       query
//     )}`
//   );
//   const data = await response.json();
//   return data.results;
// };
const API_KEY = ""; // Leave this empty for now
const BASE_URL = "https://api.themoviedb.org/3";

// Mock movie data
const mockMovies = [
  {
    id: 101,
    title: "The Mock Knight",
    poster_path: "/mock-poster-1.jpg",
    overview: "A brave mock hero saves the day.",
    release_date: "2024-08-01",
  },
  {
    id: 102,
    title: "Mockbusters: End of Code",
    poster_path: "/mock-poster-2.jpg",
    overview: "The ultimate mock sequel to a saga.",
    release_date: "2023-07-15",
  },
  {
    id: 103,
    title: "Debugging the Universe",
    poster_path: "/mock-poster-3.jpg",
    overview: "A developer travels through code and cosmos.",
    release_date: "2025-01-05",
  },
];

// Returns mock popular movies
export const getPopularMovies = async () => {
  return mockMovies;
};

// Returns filtered mock movies matching the query
export const searchMovies = async (query) => {
  const filtered = mockMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  return filtered;
};
