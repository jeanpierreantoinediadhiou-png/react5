import { useState } from "react";
import MovieList from "./components/MovieList"; 
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Film de science-fiction sur les rêves",
      posterURL:
        "https://i.ytimg.com/vi/VMobEB8voH8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAsa_3mrNGYakRKZ1g-5zwT8VK95A",
      note: 5,
    },
    {
      title: "Titanic",
      description: "Film romantique et dramatique",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluO5rajn46Bw5CtGPfA9ghntJIfyrn9XMmQ&s",
      note: 4,
    },
    {
      title: "Avatar",
      description: "Film de science-fiction et d’aventure",
      posterURL:
        "https://lumiere-a.akamaihd.net/v1/images/image_1f11c527.jpeg?region=0,0,540,810",
      note: 4,
    },
    {
      title: "Gladiator",
      description: "Film historique sur un gladiateur romain",
      posterURL:
        "https://m.media-amazon.com/images/I/51GA6V6VE1L._AC_UF894,1000_QL80_.jpg",
      note: 5,
    },
    {
      title: "Avengers: Endgame",
      description: "Film de super-héros Marvel",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2TNwXA3uB2MhrSb6dBhJS0kdprQIPH1csIQ&s",
      note: 5,
    },
    {
      title: "Joker",
      description: "Film dramatique et psychologique",
      posterURL:
        "https://media.hachette.fr/fit-in/780x1280/imgArticle/PIKA/2024/9782811697921-001-X.jpeg?source=web",
      note: 4,
    },
    {
      title: "Black Panther",
      description: "Film de super-héros africain",
      posterURL:
        "https://lumiere-a.akamaihd.net/v1/images/p_blackpanther_19754_4ac13f07.jpeg?region=0,0,540,810",
      note: 4,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchNote, setSearchNote] = useState(0);

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchesNote = movie.note >= searchNote;
    return matchesTitle && matchesNote;
  });

  return (
    <div>
      <Filter setSearchTitle={setSearchTitle} setSearchNote={setSearchNote} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;