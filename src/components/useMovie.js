import { useState } from "react";
// Hook personnalisé pour gérer les films
function useMovie() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Film de science-fiction basé sur les rêves",
      posterURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv3IAwLZ68TdHZXwE-eipkqghmbTsLSKFGvA&s",
      note: 5,
    },
    {
      title: "Titanic",
      description: "Film romantique et dramatique",
      posterURL:
        "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png",
      note: 4,
    },
    {
      title: "Avatar",
      description: "Film de science-fiction et d’aventure",
      posterURL:
        "https://lumiere-a.akamaihd.net/v1/images/image_ddf1a53b.jpeg?region=0,0,540,810",
      note: 4,
    },
    {
      title: "Gladiator",
      description: "Film historique sur un gladiateur romain",
      posterURL:
        "https://images.justwatch.com/poster/177173632/s718/gladiator-2000.jpg",
      note: 5,
    },
    {
      title: "Avengers: Endgame",
      description: "Film de super-héros Marvel",
      posterURL:
        "https://m.media-amazon.com/images/S/pv-target-images/97ec724900fd9c3d7006614ac9702f35e21386eacc63981bbad6b14baeed2197.jpg",
      note: 5,
    },
    {
      title: "Joker",
      description: "Film dramatique et psychologique",
      posterURL:
        "https://fr.web.img6.acsta.net/pictures/19/09/03/12/02/4765874.jpg",
      note: 4,  
    },
    {
      title: "Black Panther",
      description: "Film de super-héros africain",
      posterURL:
        "https://cdn.shopify.com/s/files/1/0398/4202/1535/products/Y1967BlackPanther_Blackstone__Rounded.png?v=1674834424",
      note: 4,
    },
  ]);

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return { movies, addMovie };
}

export default useMovie;