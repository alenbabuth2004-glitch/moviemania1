import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById, deleteMovie } from "../api";

function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    loadMovie();
  }, []);

  const loadMovie = async () => {
    const res = await getMovieById(id);
    setMovie(res.data);
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this movie?")) {
      await deleteMovie(id);
      navigate("/");
    }
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <img
        src={movie.poster_url}
        className="w-full h-96 object-cover rounded-xl"
      />

      <h1 className="text-4xl font-bold mt-6">{movie.title}</h1>
      <p className="text-gray-600 text-lg">{movie.genre}</p>

      <p className="mt-4">{movie.description}</p>

      <p className="mt-2 text-yellow-600 font-bold">
        ⭐ {movie.rating}/10
      </p>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => navigate(`/edit/${movie.id}`)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Edit Movie
        </button>

        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-6 py-2 rounded-lg"
        >
          Delete Movie
        </button>
      </div>
    </div>
  );
}

export default MovieDetailsPage;
