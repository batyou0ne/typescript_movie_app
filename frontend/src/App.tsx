import SearchBar from "./components/SearchBar";
import { useState, useEffect } from "react";
import type { Movie } from "./types";
import MovieCard from "./components/MovieCard";
import MovieForm from "./components/MovieForm";
import { getMovies, addMovie, toggleWatched, deleteMovie } from "./api";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "watched" | "unwatched">("all");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError("Filmler yüklenemedi");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleAdd = async (movie: Omit<Movie, "id" | "watched">) => {
    try {
      const newMovie = await addMovie(movie);
      setMovies((prev) => [newMovie, ...prev]);
    } catch (err) {
      setError("Film eklenemedi");
    }
  };

  const handleToggleWatched = async (id: number) => {
    const movie = movies.find((m) => m.id === id);
    if (!movie) return;
    try {
      const updated = await toggleWatched(id, !movie.watched);
      setMovies((prev) =>
        prev.map((m) => (m.id === id ? updated : m))
      );
    } catch (err) {
      setError("Film güncellenemedi");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError("Film silinemedi");
    }
  };

  const filteredMovies = movies.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  if (loading) return <p style={{ color: "#888" }}>Yükleniyor...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>WatchList 🎬</h1>
      <p style={{ color: "#888", marginBottom: "1.5rem" }}>
        {movies.length} içerik · {movies.filter((m) => m.watched).length} izlendi
      </p>

      {error && (
        <p style={{ color: "#e50914", marginBottom: "1rem" }}>{error}</p>
      )}

      <SearchBar onSelect={handleAdd} />
      <MovieForm onAdd={handleAdd} />

      <div style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}>
        {(["all", "watched", "unwatched"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "6px 14px",
              borderRadius: "6px",
              border: "1px solid #333",
              background: filter === f ? "#e50914" : "#1a1a1a",
              color: "#fff",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {f === "all" ? "Tümü" : f === "watched" ? "İzlendi" : "İzlenecek"}
          </button>
        ))}
      </div>

      {filteredMovies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={handleToggleWatched}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default App;