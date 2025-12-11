import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieById, updateMovie } from "../api";

function EditMoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadMovie();
  }, []);

  const loadMovie = async () => {
    const res = await getMovieById(id);
    setFormData(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateMovie(id, formData);
    navigate(`/movie/${id}`);
  };

  if (!formData.title) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl mb-6">Edit Movie</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="title" value={formData.title} onChange={handleChange} className="input" />
        <input name="genre" value={formData.genre} onChange={handleChange} className="input" />
        <textarea name="description" value={formData.description} onChange={handleChange} className="input" />
        <input name="poster_url" value={formData.poster_url} onChange={handleChange} className="input" />
        <input name="rating" value={formData.rating} onChange={handleChange} className="input" />

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditMoviePage;
