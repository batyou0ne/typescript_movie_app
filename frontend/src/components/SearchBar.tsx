import { useState, useEffect } from "react";
import type { TMDBMovie } from "../tmdb";
import { searchTMDB, getPosterUrl } from "../tmdb";
import type { Movie } from "../types";

interface SearchBarProps {
  onSelect: (movie: Omit<Movie, "id" | "watched">) => void;
}

function SearchBar({ onSelect }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchTMDB(query);
        setResults(data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (item: TMDBMovie) => {
    const title = item.title ?? item.name ?? "Bilinmiyor";
    const yearStr = item.release_date ?? item.first_air_date ?? "";
    const year = yearStr ? Number(yearStr.split("-")[0]) : 0;
    const type = item.media_type === "movie" ? "movie" : "series";
    const rating = item.vote_average ? Math.round(item.vote_average) : null;
    const posterPath = item.poster_path ?? null;

    onSelect({ title, type, year, rating, posterPath });
    setQuery("");
    setResults([]);
  };

  return (
    <div style={{ position: "relative", marginBottom: "1.5rem" }}>
      <input
        placeholder="Film veya dizi ara..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: "8px",
          padding: "10px 14px",
          color: "#fff",
          fontSize: "14px",
        }}
      />

      {loading && (
        <p style={{ color: "#888", fontSize: "13px", marginTop: "8px" }}>
          Aranıyor...
        </p>
      )}

      {results.length > 0 && (
        <div style={{
          position: "absolute",
          top: "100%",
          left: 0,
          right: 0,
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: "8px",
          marginTop: "4px",
          zIndex: 10,
          overflow: "hidden",
        }}>
          {results.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 14px",
                cursor: "pointer",
                borderBottom: "1px solid #222",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "#252525";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "transparent";
              }}
            >
              <img
                src={getPosterUrl(item.poster_path)}
                alt={item.title ?? item.name}
                style={{ width: "36px", height: "54px", borderRadius: "4px", objectFit: "cover" }}
              />
              <div>
                <p style={{ fontSize: "14px", fontWeight: 500, marginBottom: "2px" }}>
                  {item.title ?? item.name}
                </p>
                <p style={{ fontSize: "12px", color: "#888" }}>
                  {item.media_type === "movie" ? "Film" : "Dizi"} ·{" "}
                  {(item.release_date ?? item.first_air_date ?? "").split("-")[0]} ·{" "}
                  ★ {item.vote_average.toFixed(1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;