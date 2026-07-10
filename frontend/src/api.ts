import type { Movie } from "./types";

const BASE_URL = "http://localhost:3001";

export const getMovies = async (): Promise<Movie[]> => {
  const res = await fetch(`${BASE_URL}/movies`);
  if (!res.ok) throw new Error("Filmler getirilemedi");
  return res.json();
};

export const addMovie = async (
  movie: Omit<Movie, "id" | "watched">
): Promise<Movie> => {
  const res = await fetch(`${BASE_URL}/movies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  if (!res.ok) throw new Error("Film eklenemedi");
  return res.json();
};

export const toggleWatched = async (
  id: number,
  watched: boolean
): Promise<Movie> => {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ watched }),
  });
  if (!res.ok) throw new Error("Film güncellenemedi");
  return res.json();
};

export const deleteMovie = async (id: number): Promise<void> => {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Film silinemedi");
};