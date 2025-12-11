import { Link, useLocation } from "react-router-dom";
import { Home, PlusCircle, MessageSquare, Film } from "lucide-react";

function Navigation() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Film className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-semibold text-blue-600">MovieMania</span>
          </Link>

          {/* Menu Items */}
          <div className="flex items-center gap-6">

            {/* Home */}
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                isActive("/") 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            {/* Add Movie */}
            <Link
              to="/add"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                isActive("/add")
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <PlusCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Add Movie</span>
            </Link>

            {/* Reviews */}
            <Link
              to="/reviews"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                isActive("/reviews")
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              <span className="hidden sm:inline">Reviews</span>
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
