import { Link } from 'react-router-dom';
import '../css/Navbar.css';

function Navbar() {
    return(
        <nav className="navbar">
            <div className  ="Navbar-brand">
                <Link to = "/">Movie App</Link>
            </div>
                <div className="Navbar-links">
                    <Link to = "/" className ="nav-link">Home</Link>
                    <Link to = "/favourite" className ="nav-link">Favorites</Link>
                </div>
        </nav>
    );
}

export default Navbar;
