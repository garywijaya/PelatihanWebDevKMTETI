// Using TMDB API v3 - public endpoints don't require token for basic usage
// We use the public endpoints with API key (free tier)
const API_KEY = '2dca580c2a14b55200e784d157207b4d'; // public TMDB demo key
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p';

export const MOOD_PROFILES = [
  {
    id: 'heartbroken',
    emoji: '💔',
    label: 'Habis Putus',
    description: 'Lagi galau & butuh nangis',
    genres: [18, 10749],
    keywords: 'heartbreak,sad,emotional',
    color: '#e84747',
    sortBy: 'vote_average.desc',
  },
  {
    id: 'hype',
    emoji: '⚡',
    label: 'Pengen Hype',
    description: 'Mau nonton yang bikin deg-degan',
    genres: [28, 12, 878],
    keywords: 'action,adventure,epic',
    color: '#e8c547',
    sortBy: 'popularity.desc',
  },
  {
    id: 'chill',
    emoji: '🌙',
    label: 'Santai Malam',
    description: 'Buat nemenin malam yang tenang',
    genres: [35, 10751, 16],
    keywords: 'cozy,warm,feel-good',
    color: '#4a7fe8',
    sortBy: 'vote_average.desc',
  },
  {
    id: 'scared',
    emoji: '👻',
    label: 'Mau Ketakutan',
    description: 'Siap-siap tutup mata',
    genres: [27, 53],
    keywords: 'horror,thriller,scary',
    color: '#8a47e8',
    sortBy: 'popularity.desc',
  },
  {
    id: 'inspired',
    emoji: '🚀',
    label: 'Butuh Motivasi',
    description: 'Yang bikin semangat lagi',
    genres: [36, 99, 18],
    keywords: 'inspiring,biography,true story',
    color: '#47c8a0',
    sortBy: 'vote_average.desc',
  },
  {
    id: 'laugh',
    emoji: '😂',
    label: 'Pengen Ketawa',
    description: 'Hiburan ringan anti-stress',
    genres: [35, 10751],
    keywords: 'comedy,funny,laugh',
    color: '#e8a047',
    sortBy: 'popularity.desc',
  },
];

export const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western',
};

async function tmdb(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'en-US');
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB ${res.status}`);
  return res.json();
}

export async function fetchMoodMovies(mood, page = 1) {
  const data = await tmdb('/discover/movie', {
    with_genres: mood.genres.join(','),
    sort_by: mood.sortBy,
    'vote_count.gte': 200,
    'vote_average.gte': 6.5,
    page,
  });
  return data;
}

export async function searchMovies(query, page = 1) {
  return tmdb('/search/movie', { query, page });
}

export async function fetchMovieDetails(id) {
  const [detail, credits, similar, videos] = await Promise.all([
    tmdb(`/movie/${id}`),
    tmdb(`/movie/${id}/credits`),
    tmdb(`/movie/${id}/similar`),
    tmdb(`/movie/${id}/videos`),
  ]);
  return { detail, credits, similar, videos };
}

export async function fetchTrending() {
  return tmdb('/trending/movie/week');
}
