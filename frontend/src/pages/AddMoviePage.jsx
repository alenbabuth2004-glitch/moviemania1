import { useState } from "react";
import axios from "axios";

function AddMoviePage() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/movies", {
        title,
        genre,
        description,
        posterUrl,
        rating,
      });

      alert("Movie Added Successfully!");
      setTitle("");
      setGenre("");
      setDescription("");
      setPosterUrl("");
      setRating("");
    } catch (err) {
      console.error(err);
      alert("Failed to add movie");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-center text-3xl font-bold mb-10">Add Movie</h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        <input
          type="text"
          placeholder="Title"
          className="w-full p-3 border rounded-lg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Genre"
          className="w-full p-3 border rounded-lg"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full p-3 border rounded-lg"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Poster URL"
          className="w-full p-3 border rounded-lg"
          value={posterUrl}
          onChange={(e) => setPosterUrl(e.target.value)}
        />

        <input
          type="number"
          step="0.1"
          min="0"
          max="10"
          placeholder="Rating"
          className="w-full p-3 border rounded-lg"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMoviePage;
