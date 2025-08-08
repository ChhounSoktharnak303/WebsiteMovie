import { Link } from 'react-router-dom';
import { menuItems } from "../constants";
import logo from "../assets/logo1.png";

const Navbar = () => {
    return (
        <nav className="bg-secondary shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        {/* Improved logo container with better sizing */}
                        <div className="flex-shrink-0">
                            <img
                                src={logo}
                                alt="NAKMovies Logo"
                                className="h-24 w-auto object-contain"  // Changed to h-12 and w-auto
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://via.placeholder.com/48"; // Fallback image
                                }}
                            />
                        </div>
                        <span className="text-2xl font-bold text-highlight">Movies</span>
                    </div>

                    <div className="hidden md:flex space-x-8">  {/* Increased space between menu items */}
                        {menuItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.link}
                                className="text-white hover:text-highlight transition-colors duration-300 font-medium text-lg"  // Added text-lg
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Social icons - made slightly larger */}
                    <div className="flex items-center space-x-5">
                        <a href="https://www.facebook.com/chhoun.soktharnak" target="_blank" rel="noopener noreferrer">
                            <svg className="w-7 h-7 text-white hover:text-blue-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                            </svg>
                        </a>
                        <a href="https://t.me/+855976089891" target="_blank" rel="noopener noreferrer">
                            <svg className="w-7 h-7 text-white hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.03-.1.05-.2 0-.3-.06-.1-.2-.07-.37-.04-1.57.5-4.43 1.27-6.12 1.55-.7.12-1.33.11-1.93.02-.7-.13-1.25-.42-1.28-.83-.03-.47.48-.68 1.28-1.03 4.48-1.92 7.42-2.88 9.71-3.04 1.13-.08 2.15.07 2.77.46.83.53.68 1.58.63 1.82z"/>
                            </svg>
                        </a>
                        <a href="https://www.instagram.com/at_ke_r/" target="_blank" rel="noopener noreferrer">
                            <svg className="w-7 h-7 text-white hover:text-pink-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;