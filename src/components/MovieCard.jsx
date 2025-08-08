const MovieCard = ({ movie }) => {
    return (
        <div className="group relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-64 object-cover transition-opacity duration-300 group-hover:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{movie.title}</h3>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-300 text-sm">{movie.year}</span>
                    <span className="bg-highlight px-2 py-1 rounded text-xs font-bold">
            {movie.rating}/10
          </span>
                </div>
            </div>
            <a
                href={movie.link}
                className="absolute inset-0 z-10"
                aria-label={`Watch ${movie.title}`}
            ></a>
        </div>
    );
};

export default MovieCard;