import "../css/Favourite.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourite() {
    const { favourites } = useMovieContext();

    if (favourites.length === 0) {
        return (
            <div className="Favourites-empty">
                <h2>No favourite movies yet!</h2>
                <p>Start adding some movies to your favourites list.</p>
            </div>
        );
    }

    return (
        <div className="movie-grid">
            {favourites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default Favourite;