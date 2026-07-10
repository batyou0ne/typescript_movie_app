export interface Movie {
  id: number;
  title: string;
  type: "movie" | "series";
  rating: number | null;
  watched: boolean;
  year: number;
  posterPath: string | null;
}