import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

const API_URL = "http://localhost:3000/api/movies";

export default function App() {
    const [movies, setMovies] = useState([]);
    const [form, setForm] = useState({
        title: "",
        director: "",
        release_year: "",
        rating: "",
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then(setMovies);
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            fetch(`${API_URL}/${editingId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            })
                .then((res) => res.json())
                .then((updated) => {
                    setMovies(
                        movies.map((m) => (m.id === updated.id ? updated : m))
                    );
                    setEditingId(null);
                    setForm({
                        title: "",
                        director: "",
                        release_year: "",
                        rating: "",
                    });
                });
        } else {
            fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            })
                .then((res) => res.json())
                .then((newMovie) => {
                    setMovies([...movies, newMovie]);
                    setForm({
                        title: "",
                        director: "",
                        release_year: "",
                        rating: "",
                    });
                });
        }
    };

    // Edit movie
    const handleEdit = (movie) => {
        setEditingId(movie.id);
        setForm({
            title: movie.title,
            director: movie.director,
            release_year: movie.release_year,
            rating: movie.rating,
        });
    };

    // Delete movie
    const handleDelete = (id) => {
        fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() =>
            setMovies(movies.filter((m) => m.id !== id))
        );
    };

    return (
        <div className="max-w-full mx-auto py-8 flex justify-center flex-col items-center">
            <h1 className="text-3xl font-bold mb-6 text-center">
                Movie Catalog
            </h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow mb-8 w-[95%] drop-shadow-md border-l-4 border-purple-500"
            >
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <input
                        className="border p-2 rounded"
                        name="title"
                        placeholder="Title"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />
                    <input
                        className="border p-2 rounded"
                        name="director"
                        placeholder="Director"
                        value={form.director}
                        onChange={handleChange}
                    />
                    <input
                        className="border p-2 rounded"
                        name="release_year"
                        placeholder="Release Year"
                        type="number"
                        value={form.release_year}
                        onChange={handleChange}
                    />
                    <input
                        className="border p-2 rounded"
                        name="rating"
                        placeholder="Rating (1-10)"
                        type="number"
                        step="1"
                        min="0"
                        max="10"
                        value={form.rating}
                        onChange={handleChange}
                    />
                </div>
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    type="submit"
                >
                    {editingId ? "Update Movie" : "Add Movie"}
                </button>
                {editingId && (
                    <button
                        type="button"
                        className="ml-4 text-gray-600 hover:underline"
                        onClick={() => {
                            setEditingId(null);
                            setForm({
                                title: "",
                                director: "",
                                release_year: "",
                                rating: "",
                            });
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>
            <div className="w-[95%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </div>
    );
}