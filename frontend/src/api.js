import axios from "axios";

const API = "http://localhost:5000";

// Get all movies
export const getMovies = () => axios.get(`${API}/movies`);

// Get one movie
export const getMovieById = (id) => axios.get(`${API}/movies/${id}`);

// Add movie
export const addMovie = (movie) => axios.post(`${API}/movies`, movie);

// Update movie
export const updateMovie = (id, movie) =>
  axios.put(`${API}/movies/${id}`, movie);

// Delete movie
export const deleteMovie = (id) =>
  axios.delete(`${API}/movies/${id}`);
