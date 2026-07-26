import './css/App.css'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom';
import Favourite from './pages/Favourite';
import { MovieProvider } from './contexts/MovieContext';
import Navbar from './components/Navbar';

function App() {
  return (
    <MovieProvider>
     <div>
      <Navbar />
    <main className = "main-content">
     <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "/favourite" element = {<Favourite/>} />

     </Routes>
   </main>
     </div>
    </MovieProvider>
    
  );
}

export default App
