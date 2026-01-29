import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieCard from "./Components/MovieCard";
import MovieDetails from "./Components/MovieDetails";
import Favorites from "./Components/Favorites"; // <-- Import Favorites

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieCard />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/favorites" element={<Favorites />} /> 
      </Routes>
    </Router>
  );
}

export default App;
