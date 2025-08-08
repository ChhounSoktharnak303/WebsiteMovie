import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MovieCard from './components/MovieCard';
import { movies } from './constants';
import Contact from './pages/Contact';

// Home Component
const Home = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const filteredMovies = movies;

  return (
    <>
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section
  className="mb-12 relative h-96 rounded-xl overflow-hidden w-full max-w-full"
  style={{
    backgroundImage:
      "url('https://cdn-m-net.dstv.com/images/News/2022/09/09/946169/16/1662716911-47_Facebook_Post_1200x630.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-10"></div>
  <div className="absolute bottom-0 left-0 z-20 p-8 max-w-2xl">
    <h1 className="text-4xl font-bold text-white mb-4">Featured Movie Title</h1>
    <p className="text-gray-300 mb-6">Mer Ey Tv</p>
    <button className="bg-highlight hover:bg-opacity-90 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
      Watch Now
    </button>
  </div>
</section>


        {/* Movie Grid */}
        <section id="movies">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-highlight">Latest Movies</h2>
            <div className="flex space-x-2">
              {['all', 'action', 'comedy', 'drama', 'sci-fi'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter
                      ? 'bg-highlight text-white'
                      : 'bg-secondary text-gray-300 hover:bg-accent'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-secondary py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-highlight">NAKMovies</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">Your ultimate movie destination</p>
            </div>

            <div className="flex space-x-6">
              <a 
                href="https://www.facebook.com/chhoun.soktharnak" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a 
                href="https://t.me/+855976089891" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Telegram
              </a>
              <a 
                href="https://www.instagram.com/at_ke_r/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} NAKMovies. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;