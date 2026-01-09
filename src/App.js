import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import useMovie from "./components/useMovie";


function App() {
  const { movies, addMovie } = useMovie();

  const [searchTitle, setSearchTitle] = useState("");
  const [searchNote, setSearchNote] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      movie.note >= searchNote
  );

  return (
    <div>
      <h1>🎬 Movie App</h1>

      <Filter
        setSearchTitle={setSearchTitle}
        setSearchNote={setSearchNote}
      />

      <AddMovie addMovie={addMovie} />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;