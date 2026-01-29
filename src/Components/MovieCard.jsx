import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { FaRegHeart, FaHeart } from "react-icons/fa"; 
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MovieCard() {
  const [selectedDate, setSelectedDate] = useState(null);
  const apikey = "efb4794b";
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("ave");
  const [movieType, setMovieType] = useState("");
  const navigate = useNavigate();
  const [year, setYear] = useState(null);

  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const Click = (id) => {
    navigate(`movie/${id}`);
  };

  const fetchMovies = async () => {
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${searchTerm}`;
    if (movieType && year) {
      url = `https://www.omdbapi.com/?apikey=${apikey}&s=${searchTerm}&type=${movieType}&y=${year}`;
    } else if (movieType) {
      url = `https://www.omdbapi.com/?apikey=${apikey}&s=${searchTerm}&type=${movieType}`;
    } else if (year) {
      url = `https://www.omdbapi.com/?apikey=${apikey}&s=${searchTerm}&y=${year}`;
    }

    try {
      const response = await axios.get(url);
      setMovies(response?.data?.Search || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleFavorite = (movie) => {
    let updatedFavorites = [...favorites];
    const alreadyAdded = updatedFavorites.find(
      (fav) => fav.imdbID === movie.imdbID
    );

    if (alreadyAdded) {
      updatedFavorites = updatedFavorites.filter(
        (fav) => fav.imdbID !== movie.imdbID
      );
      alert(`removed from favorites`);
    } else {
      updatedFavorites.push(movie);
      alert(`added to favorites`);
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            MovieFlix
          </h1>
          <p className="text-gray-300 text-lg">Discover your next favorite movie</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <div className="relative flex-1 w-full">
              <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                type="text"
                placeholder="Search movies, series, episodes..."
                className="w-full pl-12 pr-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              onClick={() => fetchMovies(searchTerm)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto"
            >
              Search
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => {
                setSelectedDate(date);
                setYear(date.getFullYear());
              }}
              dateFormat="yyyy"
              showYearPicker
              placeholderText="Release Year"
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              popperPlacement="top-start"
            />

            <select
              value={movieType}
              onChange={(e) => setMovieType(e.target.value)}
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="" className="bg-gray-800">All Types</option>
              <option value="movie" className="bg-gray-800">Movies</option>
              <option value="series" className="bg-gray-800">TV Series</option>
              <option value="episode" className="bg-gray-800">Episodes</option>
            </select>

            <button
              onClick={() => fetchMovies()}
              className="px-4 py-3 bg-white/20 border border-white/30 text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-medium"
            >
              Apply Filters
            </button>

            <button
              onClick={() => navigate("/favorites")}
              className="px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:from-red-600 hover:to-pink-600 transition-all duration-300 font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <FaHeart className="text-lg" /> Favorites
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies?.map((movie) => (
            <div
              key={movie.imdbID}
              className="group bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 hover:border-purple-500/50 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-2xl"
              onClick={() => Click(movie.imdbID)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : '/api/placeholder/300/450'}
                  alt={movie.Title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-3 right-3">
                  {favorites.some((fav) => fav.imdbID === movie.imdbID) ? (
                    <FaHeart
                      className="text-2xl text-red-500 cursor-pointer hover:scale-125 transition-transform duration-200 drop-shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFavorite(movie);
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      className="text-2xl text-white cursor-pointer hover:scale-125 hover:text-red-500 transition-all duration-200 drop-shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFavorite(movie);
                      }}
                    />
                  )}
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

        {movies?.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-2xl font-bold text-white mb-2">No movies found</h3>
            <p className="text-gray-400">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
