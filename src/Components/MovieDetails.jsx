import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaStar, FaCalendar, FaGlobe, FaClock, FaHeart, FaRegHeart } from "react-icons/fa";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const apikey = "efb4794b";
  const [movie, setMovie] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const fetchMovieDetails = async () => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${apikey}&i=${id}&plot=full`
      );
      setMovie(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    }
  };

  const handleFavorite = () => {
    if (!movie) return;
    
    let updatedFavorites = [...favorites];
    const alreadyAdded = updatedFavorites.find(
      (fav) => fav.imdbID === movie.imdbID
    );

    if (alreadyAdded) {
      updatedFavorites = updatedFavorites.filter(
        (fav) => fav.imdbID !== movie.imdbID
      );
    } else {
      updatedFavorites.push({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Type: movie.Type,
        Poster: movie.Poster
      });
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  useEffect(() => {
    fetchMovieDetails();
  }, [id]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading movie details...</p>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
          >
            <FaArrowLeft /> Back to Home
          </button>
          
          <button
            onClick={handleFavorite}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-medium ${
              isFavorite 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600' 
                : 'bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20'
            }`}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="relative group">
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : '/api/placeholder/400/600'}
                  alt={movie.Title}
                  className="w-full rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {movie.Title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {movie.imdbRating !== 'N/A' && (
                    <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-1 rounded-full">
                      <FaStar className="text-yellow-400" />
                      <span className="text-white font-semibold">{movie.imdbRating}/10</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                    <FaCalendar className="text-gray-300" />
                    <span className="text-white">{movie.Year}</span>
                  </div>
                  <div className="bg-purple-500/30 px-3 py-1 rounded-full">
                    <span className="text-white capitalize">{movie.Type}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Released</h3>
                    <p className="text-white">{movie.Released}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Genre</h3>
                    <div className="flex flex-wrap gap-2">
                      {movie.Genre.split(', ').map((genre, index) => (
                        <span key={index} className="bg-white/20 px-2 py-1 rounded-full text-sm text-white">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Director</h3>
                    <p className="text-white">{movie.Director}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Runtime</h3>
                    <div className="flex items-center gap-2">
                      <FaClock className="text-gray-300" />
                      <span className="text-white">{movie.Runtime}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Language</h3>
                    <div className="flex items-center gap-2">
                      <FaGlobe className="text-gray-300" />
                      <span className="text-white">{movie.Language}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-purple-300 font-semibold mb-2">Country</h3>
                    <p className="text-white">{movie.Country}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-purple-300 font-semibold mb-2">Cast</h3>
                <p className="text-white">{movie.Actors}</p>
              </div>
              
              <div>
                <h3 className="text-purple-300 font-semibold mb-3">Plot</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{movie.Plot}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
