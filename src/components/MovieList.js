import React , {useState} from "react";
import CardMovie from "./MovieCard";
import useMovie from "./useMovie";

const Movies = () => {
    const [movieList, setMovieList] = useState(useMovie); // Initialiser avec les films importés
   // Initialiser l'état pour les données du formulaire
    const [movieData, setMovieData] = useState({
        id: "",
        title: "",
        director: "",
        year: "",
        rating: "",
        poster: ""
    });

    

    // Gérer les changements dans le formulaire
  const handleChange = (e) => {

        setMovieData(prevData => ({
            ...prevData,
            [e.target.name]: e.target.value
        }));
    };

    // Gérer la soumission du formulaire
    const handleSubmit = (e) => {
        e.preventDefault();

        // Add logic to handle form submission, e.g., updating a movie list
        setMovieList(prevList => ([
            ...prevList,
            {...movieData}
        ]));

    };

    // Gérer la soumission du formulaire
    console.log("movielist" , movieList);
    

    return (
        <div>
            <div>
                <h2>Add a New Movie</h2>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Title:</label>
                        <input type="text" name="title"
                            value={movieData.title}
                            onChange={handleChange}
                        
                       
                        />
                    </div>
                    <div>
                        <label>Director:</label>
                        <input type="text" name="director"
                            value={movieData.director}
                            onChange={handleChange}
                        
 
                        />
                    </div>
                    <div>
                        <label>Year:</label>
                        <input type="number" name="year"
                            value={movieData.year} 
                            onChange={handleChange} 
                            
                            
                        />
                    </div>
                    <div>
                        <label>Rating:</label>
                        <input type="number" step="0.1" name="rating"
                            value={movieData.rating} 
                            onChange={handleChange} 
                            
                            
                        />
                    </div>
                    <div>
                        <label>Poster URL:</label>
                        <input type="text" name="poster"
                            value={movieData.poster} 
                            onChange={handleChange} 
                            
                            
                        />
                    </div>
                    <button type="submit">Add Movie</button>
                </form>
            </div>
            <h2>Movie List</h2>
            {
                movieList.map((movieItem) => (
                    <CardMovie key={movieItem.id} movie={movieItem} />
                ))
            }


        </div>
    );
}
export default Movies;