import MovieCard from "../components/MovieCard";
import {useState,useEffect} from "react";
import '../css/Home.css';
import {searchMovies,popularMovies} from "../services/api.js";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

useEffect(() => {
    const loadMovies = async () => {
        try{
            const popularmovies = await popularMovies();
            setMovies(popularmovies);
        } catch (error) {
            console.log(error);
            setError("Failed to fetch movies. Please try again later.");
        }
        finally {
            setLoading(false);
        }
    }

    loadMovies();
},[]);

const handleSearch = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return;
    if(loading) return;

    setLoading(true);
    try{
        const searchResults = await searchMovies(searchQuery);
        setMovies(searchResults);
        setError(null);
    }catch(err){
        console.log(err);
        setError("Failed to search movies. Please try again later.");
    }
    finally {
        setLoading(false);
    }

    setSearchQuery("");
};

    return(
         <div className="Home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text"
                placeholder="Search movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                
                />
                <button type = "submit" className = " search-button "> search</button>
            </form>

            {error && <div className="error">{error}</div>}

            {loading ? (
                <div className="loading">Loading...</div>
            ) :  ( 
            <div className="movie-grid">
                {movies.map((movie) => (
                    // to display only the movies that match the search query
                    (
                        <MovieCard movie={movie} key = {movie.id}/>
                    )
                ))}
            </div>
            )}
    </div>
    );
}

export default Home;