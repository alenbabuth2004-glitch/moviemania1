import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMovie } from "../api";

function AddMoviePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    description: "",
    poster_url: "",
    rating: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMovie(formData);
    navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl mb-6">Add Movie</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" onChange={handleChange} placeholder="Title" className="input" />
        <input name="genre" onChange={handleChange} placeholder="Genre" className="input" />
        <textarea name="description" onChange={handleChange} placeholder="Description" className="input" />
        <input name="poster_url" onChange={handleChange} placeholder="Poster URL" className="input" />
        <input name="rating" onChange={handleChange} placeholder="Rating" className="input" />

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMoviePage;
