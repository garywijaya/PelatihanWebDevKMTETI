import { IMG_BASE } from '../utils/tmdb';
import './WatchlistPage.css';

export default function WatchlistPage({ watchlist, onSelectMovie, toggleWatchlist }) {
  if (watchlist.length === 0) {
    return (
      <div className="watchlist-empty">
        <div className="watchlist-empty-icon">🎬</div>
        <h2>Watchlist Kosong</h2>
        <p>Tambahkan film yang ingin kamu tonton nanti dari halaman beranda.</p>
      </div>
    );
  }

  return (
    <section className="watchlist-page">
      <div className="watchlist-header">
        <h2 className="watchlist-heading">
          <em>Watchlist</em> Kamu
        </h2>
        <p className="watchlist-count">{watchlist.length} film tersimpan</p>
      </div>

      <div className="watchlist-grid">
        {watchlist.map((movie, i) => {
          const poster = movie.poster_path ? `${IMG_BASE}/w342${movie.poster_path}` : null;
          const year = movie.release_date?.slice(0, 4) || '—';
          return (
            <div key={movie.id} className="wl-item" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="wl-poster" onClick={() => onSelectMovie(movie)}>
                {poster
                  ? <img src={poster} alt={movie.title} />
                  : <div className="wl-poster-placeholder">🎬</div>
                }
                <div className="wl-overlay">Lihat Detail</div>
              </div>
              <div className="wl-info">
                <p className="wl-title" onClick={() => onSelectMovie(movie)}>{movie.title}</p>
                <p className="wl-year">{year} · ★ {movie.vote_average?.toFixed(1)}</p>
                <button className="wl-remove" onClick={() => toggleWatchlist(movie)}>
                  ✕ Hapus
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
