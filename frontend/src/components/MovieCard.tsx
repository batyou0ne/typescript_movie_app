import type { Movie } from "../types";
import { getPosterUrl } from "../tmdb";

interface MovieCardProps {
  movie: Movie;
  onToggleWatched: (id: number) => void;
  onDelete: (id: number) => void;
}

function MovieCard({ movie, onToggleWatched, onDelete }: MovieCardProps) {
  return (
    <div style={{
      background: "#1a1a1a",
      border: "1px solid #333",
      borderRadius: "8px",
      padding: "1rem",
      marginBottom: "0.75rem",
      display: "flex",
      gap: "1rem",
      alignItems: "center",
    }}>
      <img
        src={getPosterUrl(movie.posterPath)}
        alt={movie.title}
        style={{
          width: "60px",
          height: "90px",
          borderRadius: "6px",
          objectFit: "cover",
          flexShrink: 0,
        }}
      />
      <div style={{ flex: 1 }}>
        <h3 style={{ marginBottom: "4px" }}>{movie.title}</h3>
        <span style={{ color: "#888", fontSize: "14px" }}>
          {movie.year} · {movie.type === "movie" ? "Film" : "Dizi"}
        </span>
        {movie.rating !== null && (
          <span style={{ marginLeft: "8px", color: "#f5c518" }}>
            ★ {movie.rating}
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <button
          onClick={() => onToggleWatched(movie.id)}
          style={{
            background: movie.watched ? "#2d5a27" : "#333",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "6px 14px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          {movie.watched ? "İzlendi ✓" : "İzlenecek"}
        </button>
        <button
          onClick={() => onDelete(movie.id)}
          style={{
            background: "transparent",
            color: "#888",
            border: "1px solid #333",
            borderRadius: "6px",
            padding: "6px 10px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default MovieCard;