import { useState, useEffect } from 'react';
import { IMG_BASE } from '../utils/tmdb';
import './TrendingBanner.css';

export default function TrendingBanner({ movies, onSelect, toggleWatchlist, isInWatchlist }) {
  const [current, setCurrent] = useState(0);
  const featured = movies.slice(0, 5);

  useEffect(() => {
    if (featured.length === 0) return;
    const t = setInterval(() => setCurrent(c => (c + 1) % featured.length), 5000);
    return () => clearInterval(t);
  }, [featured.length]);

  if (featured.length === 0) return null;
  const movie = featured[current];
  const backdrop = movie.backdrop_path ? `${IMG_BASE}/original${movie.backdrop_path}` : null;

  return (
    <div className="trending-banner">
      <div className="trending-bg">
        {backdrop && <img key={movie.id} src={backdrop} alt="" className="trending-bg-img" />}
        <div className="trending-gradient" />
      </div>

      <div className="trending-content">
        <div className="trending-badge">🔥 Trending Minggu Ini</div>
        <h2 className="trending-title">{movie.title}</h2>
        <p className="trending-overview">{movie.overview?.slice(0, 180)}...</p>
        <div className="trending-meta">
          <span className="trending-rating">★ {movie.vote_average?.toFixed(1)}</span>
          <span className="trending-year">{movie.release_date?.slice(0, 4)}</span>
        </div>
        <div className="trending-actions">
          <button className="trending-btn trending-btn--primary" onClick={() => onSelect(movie)}>
            Lihat Detail →
          </button>
          <button
            className={`trending-btn ${isInWatchlist(movie.id) ? 'trending-btn--active' : 'trending-btn--outline'}`}
            onClick={() => toggleWatchlist(movie)}
          >
            {isInWatchlist(movie.id) ? '✓ Watchlist' : '+ Watchlist'}
          </button>
        </div>
      </div>

      <div className="trending-dots">
        {featured.map((_, i) => (
          <button
            key={i}
            className={`trending-dot ${i === current ? 'trending-dot--active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
