function MovieCard({ movie, onEdit, onDelete }) {
    return (
        <div className="bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200 border border-purple-300 rounded-xl shadow-lg p-6 flex flex-col justify-between min-h-[210px]">
            <div>
                <h2 className="text-xl font-bold text-purple-900 mb-2 truncate">
                    {movie.title}
                </h2>
                <p className="text-purple-700 mb-1">
                    <span className="font-semibold">Director:</span>{" "}
                    {movie.director || (
                        <span className="italic text-gray-400">N/A</span>
                    )}
                </p>
                <p className="text-purple-700 mb-1">
                    <span className="font-semibold">Release Year:</span>{" "}
                    {movie.release_year || (
                        <span className="italic text-gray-400">N/A</span>
                    )}
                </p>
                <p className="text-purple-700 mb-3">
                    <span className="font-semibold">Rating:</span>{" "}
                    <span className="inline-block bg-purple-800 text-white px-2 py-0.5 rounded text-sm">
                        {movie.rating || "N/A"}
                    </span>
                </p>
            </div>
            <div className="flex gap-2 mt-2">
                <button
                    className="flex-1 bg-gradient-to-r from-purple-700 to-purple-900 text-white px-3 py-1 rounded-lg hover:from-purple-800 hover:to-purple-950 transition-colors"
                    onClick={() => onEdit(movie)}
                >
                    Edit
                </button>
                <button
                    className="flex-1 bg-white border border-purple-700 text-purple-800 px-3 py-1 rounded-lg hover:bg-purple-100 transition-colors"
                    onClick={() => onDelete(movie.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default MovieCard;