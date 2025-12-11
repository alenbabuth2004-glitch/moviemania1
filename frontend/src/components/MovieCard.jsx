import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-white rounded-xl shadow hover:shadow-xl transition p-4 cursor-pointer">

        <img
          src={movie.posterUrl}   // ⭐ FIXED HERE
          alt={movie.title}
          className="w-full h-80 object-cover rounded-lg"
        />

        <h3 className="text-xl mt-3 font-semibold">{movie.title}</h3>

        <p className="text-sm text-gray-600">{movie.genre}</p>

        <p className="text-yellow-600 font-bold mt-1">
          ⭐ {movie.rating}/10
        </p>

      </div>
    </Link>
  );
}

export default MovieCard;
