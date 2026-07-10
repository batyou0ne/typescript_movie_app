import { useState } from "react";
import type { Movie } from "../types"

interface movieFormProps {
    onAdd: (movie: Movie) => void;
}

function movieForm({ onAdd }: movieFormProps){
    const [title, setTitle] = useState("");
    const [type, setType] = useState<Movie["type"]>("movie");
    const [year, setYear] = useState<number>(2024);
    const [rating, setRating] = useState<number | null>(null);

    const handleSubmit = () => {
        if (!title.trim()) return;

        const newMovie: Movie = {
            id: Date.now(),
            title,
            type,
            year,
            rating,
            watched: false,
        };

        onAdd(newMovie);
        setTitle("");
        setType("movie");
        setYear(2024);
        setRating(null);
    };

    return (
    <div style={{
      background: "#1a1a1a",
      border: "1px solid #333",
      borderRadius: "8px",
      padding: "1.25rem",
      marginBottom: "2rem",
    }}>
      <h2 style={{ marginBottom: "1rem", fontSize: "16px" }}>Yeni ekle</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          placeholder="Başlık"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as Movie["type"])}
          style={inputStyle}
        >
          <option value="movie">Film</option>
          <option value="series">Dizi</option>
        </select>

        <input
          type="number"
          placeholder="Yıl"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Puan (opsiyonel, 1-10)"
          min={1}
          max={10}
          value={rating ?? ""}
          onChange={(e) =>
            setRating(e.target.value === "" ? null : Number(e.target.value))
          }
          style={inputStyle}
        />

        <button
          onClick={handleSubmit}
          style={{
            background: "#e50914",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "10px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "500",
          }}
        >
          Ekle
        </button>
      </div>
    </div>
  );

}

const inputStyle: React.CSSProperties = {
  background: "#0f0f0f",
  border: "1px solid #333",
  borderRadius: "6px",
  padding: "8px 12px",
  color: "#fff",
  fontSize: "14px",
};

export default movieForm;