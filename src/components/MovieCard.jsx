import "../css/Moviecard.css"
import {useMovieContext} from "../contexts/MovieContext"

function MovieCard({movie}) {
    const{  isFavourite,addToFavourites,removeFromFavourites} = useMovieContext();
    const favourite = isFavourite(movie.id);
    
    function onfavourite(e){
        e.preventDefault();
        if(favourite){
            removeFromFavourites(movie.id);
        }else{
            addToFavourites(movie);
        }
    }

  return (
    <div className="movie-card">
        <div className="movie-poster">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className = "movie-overlay">
                <button className={`favourite-button ${favourite ? 'active' : ''}`} onClick={onfavourite}
                >
                ❤️
                </button>
            </div>
        </div>
        <div className="movie-details">
            <h3>{movie.title}</h3>
            <p>{movie.overview}</p>
        </div>
    </div>
    
   
 );
}
export default MovieCard;