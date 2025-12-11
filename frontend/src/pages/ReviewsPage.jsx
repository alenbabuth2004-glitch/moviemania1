import { useState, useEffect } from "react";
import { MessageSquare, MapPin, Star } from "lucide-react";

export default function ReviewsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    movieTitle: "",
    rating: "",
    review: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [geolocation, setGeolocation] = useState({
    latitude: null,
    longitude: null,
    error: null
  });

  // Geolocation fetch
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGeolocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            error: null
          });
        },
        (error) => {
          setGeolocation({
            latitude: null,
            longitude: null,
            error: error.message
          });
        }
      );
    } else {
      setGeolocation({
        latitude: null,
        longitude: null,
        error: "Geolocation is not supported by your browser"
      });
    }
  }, []);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));

    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: "" }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.movieTitle.trim())
      newErrors.movieTitle = "Movie title is required";

    if (!formData.rating) {
      newErrors.rating = "Rating is required";
    } else {
      const num = parseInt(formData.rating);
      if (num < 1 || num > 10 || isNaN(num)) {
        newErrors.rating = "Rating must be 1–10";
      }
    }

    if (!formData.review.trim()) {
      newErrors.review = "Review is required";
    } else if (formData.review.trim().length < 10) {
      newErrors.review = "Review must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Review submitted:", formData);
      setSubmitted(true);

      // Reset after 3 sec
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          movieTitle: "",
          rating: "",
          review: ""
        });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquare className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl">Movie Reviews</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Share your thoughts and help others discover great movies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Review Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl mb-6">Write a Review</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">
                  Thank you! Your review was submitted successfully.
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="space-y-6">

                  {/* NAME */}
                  <div>
                    <label className="block text-sm mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block text-sm mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="email@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* MOVIE TITLE */}
                  <div>
                    <label className="block text-sm mb-2">Movie Title *</label>
                    <input
                      type="text"
                      name="movieTitle"
                      value={formData.movieTitle}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg ${
                        errors.movieTitle ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Enter the movie name"
                    />
                    {errors.movieTitle && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.movieTitle}
                      </p>
                    )}
                  </div>

                  {/* RATING */}
                  <div>
                    <label className="block text-sm mb-2">Rating (1–10) *</label>
                    <div className="relative">
                      <select
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg appearance-none ${
                          errors.rating ? "border-red-500" : "border-gray-300"
                        }`}
                      >
                        <option value="">Select Rating</option>
                        {[1,2,3,4,5,6,7,8,9,10].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                      <Star className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                    {errors.rating && (
                      <p className="text-red-500 text-sm mt-1">{errors.rating}</p>
                    )}
                  </div>

                  {/* REVIEW TEXT */}
                  <div>
                    <label className="block text-sm mb-2">Your Review *</label>
                    <textarea
                      name="review"
                      value={formData.review}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 border rounded-lg resize-none ${
                        errors.review ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Share your thoughts..."
                    />
                    {errors.review && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.review}
                      </p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                      {formData.review.length} characters (minimum 10)
                    </p>
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Submit Review
                </button>

              </form>
            </div>
          </div>

          {/* GEOLOCATION CARD */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">

              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl">Your Location</h3>
              </div>

              {geolocation.error ? (
                <p className="text-sm text-gray-600">{geolocation.error}</p>
              ) : geolocation.latitude == null ? (
                <p className="text-sm text-gray-600">Detecting your location...</p>
              ) : (
                <div className="space-y-3">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">Latitude</p>
                    <p>{geolocation.latitude.toFixed(6)}°</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">Longitude</p>
                    <p>{geolocation.longitude.toFixed(6)}°</p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
