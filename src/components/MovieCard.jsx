import { IMG_BASE, GENRE_MAP } from '../utils/tmdb';
import './MovieCard.css';

export default function MovieCard({ movie, onSelect, onToggleWatchlist, isInWatchlist, index = 0 }) {
  const poster = movie.poster_path
    ? `${IMG_BASE}/w500${movie.poster_path}`
    : null;

  const year = movie.release_date?.slice(0, 4) || '—';
  const rating = movie.vote_average?.toFixed(1) || '—';
  const genres = (movie.genre_ids || []).slice(0, 2).map(id => GENRE_MAP[id]).filter(Boolean);

  return (
    <article
      className="movie-card"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="movie-poster" onClick={() => onSelect(movie)}>
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" />
        ) : (
          <div className="movie-poster-placeholder">
            <span>🎬</span>
          </div>
        )}
        <div className="movie-overlay">
          <button className="movie-play-btn">▶ Detail</button>
        </div>
        <div className="movie-rating">
          <span className="rating-star">★</span>
          <span>{rating}</span>
        </div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title" onClick={() => onSelect(movie)}>{movie.title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{year}</span>
          {genres.map(g => (
            <span key={g} className="movie-genre-tag">{g}</span>
          ))}
        </div>
        <button
          className={`watchlist-btn ${isInWatchlist ? 'watchlist-btn--active' : ''}`}
          onClick={() => onToggleWatchlist(movie)}
        >
          {isInWatchlist ? '✓ Watchlist' : '+ Watchlist'}
        </button>
      </div>
    </article>
  );
}
