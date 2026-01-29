import React, { useState } from "react";
import { FaHeart, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  
  const handleClick = (id) => {
    navigate(`/movie/${id}`);
  };

  const handleFavorite = (movie) => {
    const updatedFavorites = favorites.filter(
      (fav) => fav.imdbID !== movie.imdbID
    );
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
          >
            <FaArrowLeft /> Back to Home
          </button>
          <h1 className="text-3xl md:text-5xl font-bold text-white bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            My Favorites
          </h1>
          <div className="w-32"></div>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">💔</div>
            <h3 className="text-3xl font-bold text-white mb-4">No favorites yet</h3>
            <p className="text-gray-400 text-lg mb-8">Start adding movies to your favorites to see them here</p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Discover Movies
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-300 text-lg">
                You have {favorites.length} favorite{favorites.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {favorites.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="group bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 hover:border-purple-500/50 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-2xl"
                  onClick={() => handleClick(movie.imdbID)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : '/api/placeholder/300/450'}
                      alt={movie.Title}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="absolute top-3 right-3">
                      <FaHeart
                        className="text-2xl text-red-500 cursor-pointer hover:scale-125 transition-transform duration-200 drop-shadow-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFavorite(movie);
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-white text-lg mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                      {movie.Title}
                    </h3>
                    <div className="flex justify-between items-center text-sm text-gray-300">
                      <span className="bg-white/20 px-2 py-1 rounded-full">{movie.Year}</span>
                      <span className="bg-purple-500/30 px-2 py-1 rounded-full capitalize">{movie.Type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Favorites;
