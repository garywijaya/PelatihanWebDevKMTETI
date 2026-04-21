import MovieCard from './MovieCard';
import './MovieGrid.css';

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 'var(--radius-md)' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="skeleton" style={{ height: 16, width: '80%' }} />
        <div className="skeleton" style={{ height: 12, width: '50%' }} />
        <div className="skeleton" style={{ height: 30 }} />
      </div>
    </div>
  );
}

export default function MovieGrid({ movies, loading, onSelectMovie, toggleWatchlist, isInWatchlist, title, subtitle, mood, currentPage, totalPages, onPageChange }) {
  return (
    <section className="movie-grid-section">
      {(title || subtitle) && (
        <div className="grid-header">
          {mood && <span className="grid-mood-emoji">{mood.emoji}</span>}
          <div>
            {title && <h2 className="grid-title">{title}</h2>}
            {subtitle && <p className="grid-subtitle">{subtitle}</p>}
          </div>
        </div>
      )}

      <div className="movie-grid">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
          : movies.map((movie, i) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectMovie}
              onToggleWatchlist={toggleWatchlist}
              isInWatchlist={isInWatchlist(movie.id)}
              index={i}
            />
          ))
        }
      </div>

      {!loading && movies.length === 0 && (
        <div className="grid-empty">
          <div className="grid-empty-icon">🔍</div>
          <p>Tidak ada film yang ditemukan.</p>
        </div>
      )}

      {totalPages > 1 && !loading && (
        <div className="pagination">
          <button
            className="page-btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Sebelumnya
          </button>
          <span className="page-info">Hal {currentPage} / {Math.min(totalPages, 20)}</span>
          <button
            className="page-btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= Math.min(totalPages, 20)}
          >
            Berikutnya →
          </button>
        </div>
      )}
    </section>
  );
}
