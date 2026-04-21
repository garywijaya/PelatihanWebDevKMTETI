import { useEffect, useState } from 'react';
import { fetchMovieDetails, IMG_BASE } from '../utils/tmdb';
import './MovieModal.css';

export default function MovieModal({ movie, onClose, onToggleWatchlist, isInWatchlist, onSelectMovie }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    if (!movie) return;
    setLoading(true);
    setData(null);
    setActiveTab('about');
    fetchMovieDetails(movie.id)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [movie]);

  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!movie) return null;

  const backdrop = movie.backdrop_path
    ? `${IMG_BASE}/w1280${movie.backdrop_path}`
    : null;

  const poster = movie.poster_path
    ? `${IMG_BASE}/w500${movie.poster_path}`
    : null;

  const detail = data?.detail;
  const cast = data?.credits?.cast?.slice(0, 8) || [];
  const similarMovies = data?.similar?.results?.slice(0, 6) || [];
  const trailer = data?.videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');

  const runtime = detail?.runtime
    ? `${Math.floor(detail.runtime / 60)}j ${detail.runtime % 60}m`
    : null;

  const genres = detail?.genres?.map(g => g.name) || [];
  const year = (detail?.release_date || movie.release_date || '').slice(0, 4);
  const rating = (detail?.vote_average || movie.vote_average || 0).toFixed(1);
  const overview = detail?.overview || movie.overview || '';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Backdrop */}
        <div className="modal-backdrop-img">
          {backdrop && <img src={backdrop} alt="" />}
          <div className="modal-backdrop-overlay" />
        </div>

        <div className="modal-content">
          {/* Hero */}
          <div className="modal-hero">
            <div className="modal-poster">
              {poster ? (
                <img src={poster} alt={movie.title} />
              ) : (
                <div className="modal-poster-placeholder">🎬</div>
              )}
            </div>
            <div className="modal-hero-info">
              <h2 className="modal-title">{movie.title}</h2>
              <div className="modal-tags">
                {year && <span className="modal-tag">{year}</span>}
                {runtime && <span className="modal-tag">{runtime}</span>}
                <span className="modal-tag modal-tag--gold">★ {rating}</span>
                {genres.slice(0, 3).map(g => (
                  <span key={g} className="modal-tag">{g}</span>
                ))}
              </div>

              <p className="modal-overview">
                {loading ? 'Memuat informasi...' : overview || 'Tidak ada sinopsis.'}
              </p>

              <div className="modal-actions">
                {trailer ? (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-btn modal-btn--primary"
                  >
                    ▶ Tonton Trailer
                  </a>
                ) : (
                  <span className="modal-btn modal-btn--disabled">▶ Trailer Tidak Tersedia</span>
                )}
                <button
                  className={`modal-btn ${isInWatchlist(movie.id) ? 'modal-btn--active' : 'modal-btn--outline'}`}
                  onClick={() => onToggleWatchlist(movie)}
                >
                  {isInWatchlist(movie.id) ? '✓ Di Watchlist' : '+ Watchlist'}
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="modal-tabs">
            {['about', 'cast', 'similar'].map(tab => (
              <button
                key={tab}
                className={`modal-tab ${activeTab === tab ? 'modal-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'about' ? 'Detail' : tab === 'cast' ? 'Pemain' : 'Film Serupa'}
              </button>
            ))}
          </div>

          <div className="modal-tab-content">
            {/* About */}
            {activeTab === 'about' && (
              <div className="modal-about">
                {loading ? (
                  <div className="modal-loading">
                    <div className="loader" />
                    <p>Memuat detail film...</p>
                  </div>
                ) : (
                  <div className="modal-stats">
                    {detail?.production_companies?.slice(0, 3).map(c => (
                      <div key={c.id} className="modal-stat">
                        <span className="stat-label">Studio</span>
                        <span className="stat-value">{c.name}</span>
                      </div>
                    ))}
                    <div className="modal-stat">
                      <span className="stat-label">Tanggal Rilis</span>
                      <span className="stat-value">{detail?.release_date || '—'}</span>
                    </div>
                    <div className="modal-stat">
                      <span className="stat-label">Bahasa Asli</span>
                      <span className="stat-value">{detail?.original_language?.toUpperCase() || '—'}</span>
                    </div>
                    <div className="modal-stat">
                      <span className="stat-label">Total Vote</span>
                      <span className="stat-value">{detail?.vote_count?.toLocaleString() || '—'}</span>
                    </div>
                    <div className="modal-stat">
                      <span className="stat-label">Popularitas</span>
                      <span className="stat-value">{Math.round(detail?.popularity || 0)}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Cast */}
            {activeTab === 'cast' && (
              <div className="cast-grid">
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="cast-skeleton">
                      <div className="skeleton" style={{ width: 64, height: 64, borderRadius: '50%' }} />
                      <div className="skeleton" style={{ height: 12, width: 80 }} />
                    </div>
                  ))
                ) : cast.length > 0 ? cast.map(person => (
                  <div key={person.id} className="cast-card">
                    <div className="cast-photo">
                      {person.profile_path
                        ? <img src={`${IMG_BASE}/w185${person.profile_path}`} alt={person.name} />
                        : <span>👤</span>
                      }
                    </div>
                    <p className="cast-name">{person.name}</p>
                    <p className="cast-char">{person.character}</p>
                  </div>
                )) : <p className="text-muted">Data pemain tidak tersedia.</p>}
              </div>
            )}

            {/* Similar */}
            {activeTab === 'similar' && (
              <div className="similar-grid">
                {loading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 'var(--radius-md)' }} />
                  ))
                ) : similarMovies.length > 0 ? similarMovies.map(m => (
                  <div key={m.id} className="similar-card" onClick={() => { onSelectMovie(m); }}>
                    {m.poster_path
                      ? <img src={`${IMG_BASE}/w342${m.poster_path}`} alt={m.title} />
                      : <div className="similar-placeholder">🎬</div>
                    }
                    <p className="similar-title">{m.title}</p>
                  </div>
                )) : <p className="text-muted">Tidak ada film serupa.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
