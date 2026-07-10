const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export interface TMDBMovie {
    id: number;
    title?: string;
    name?: string;
    release_date?: string;
    first_air_date?: string;
    media_type: "movie" | "tv";
    vote_average: number;
    poster_path: string | null;
    overview: string;
}

export interface TMDBSearchResult {
    results: TMDBMovie[];
}

export const searchTMDB = async (query: string): Promise<TMDBMovie[]> => {
    if (!query.trim()) return [];

    const res = await fetch(
        `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=tr-TR`
    );

    if (!res.ok) throw new Error("TMDB'den veri alınamadı");

    const data: TMDBSearchResult = await res.json();

    return data.results.filter(
        (item) => item.media_type === "movie" || item.media_type === "tv"
    );
};

export const getPosterUrl = (path: string | null): string => {
    if (!path) return "https://via.placeholder.com/94x141?text=Poster+Yok";
    return `https://image.tmdb.org/t/p/w94_and_h141_bestv2${path}`;
}