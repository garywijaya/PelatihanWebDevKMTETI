import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import MoodPicker from './components/MoodPicker';
import MovieGrid from './components/MovieGrid';
import MovieModal from './components/MovieModal';
import TrendingBanner from './components/TrendingBanner';
import WatchlistPage from './components/WatchlistPage';
import Footer from './components/Footer';
import { fetchMoodMovies, searchMovies, fetchTrending } from './utils/tmdb';
import { useWatchlist } from './hooks/useWatchlist';
import './App.css';

export default function App() {
  const [activeView, setActiveView] = useState('home'); // 'home' | 'watchlist' | 'search'
  const [selectedMood, setSelectedMood] = useState(null);
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const { watchlist, toggleWatchlist, isInWatchlist } = useWatchlist();

  // Load trending on mount
  useEffect(() => {
    fetchTrending()
      .then(d => setTrending(d.results || []))
      .catch(console.error);
  }, []);

  const loadMoodMovies = useCallback(async (mood, pageNum = 1) => {
    setLoading(true);
    setMovies([]);
    try {
      const data = await fetchMoodMovies(mood, pageNum);
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    setActiveView('home');
    setSearchQuery('');
    setPage(1);
    loadMoodMovies(mood, 1);
    window.scrollTo({ top: document.querySelector('.mood-section')?.offsetHeight + 68 || 400, behavior: 'smooth' });
  };

  const handleSearch = async (query) => {
    setActiveView('search');
    setSelectedMood(null);
    setSearchQuery(query);
    setPage(1);
    setLoading(true);
    setMovies([]);
    try {
      const data = await searchMovies(query, 1);
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (selectedMood) {
      await loadMoodMovies(selectedMood, newPage);
    } else if (searchQuery) {
      setLoading(true);
      setMovies([]);
      try {
        const data = await searchMovies(searchQuery, newPage);
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    }
  };

  const handleGoHome = () => {
    setActiveView('home');
    setSelectedMood(null);
    setMovies([]);
    setSearchQuery('');
    setPage(1);
  };

  const showGrid = movies.length > 0 || loading;
  const gridTitle = activeView === 'search'
    ? `Hasil pencarian: "${searchQuery}"`
    : selectedMood
    ? `Film untuk mood: ${selectedMood.label}`
    : '';

  return (
    <>
      <div className="grain-overlay" />

      <Navbar
        activeView={activeView}
        setActiveView={(v) => {
          if (v === 'home') handleGoHome();
          else setActiveView(v);
        }}
        watchlistCount={watchlist.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />

      <main>
        {activeView === 'watchlist' ? (
          <WatchlistPage
            watchlist={watchlist}
            onSelectMovie={setSelectedMovie}
            toggleWatchlist={toggleWatchlist}
          />
        ) : (
          <>
            {/* Trending Banner — shown on home with no mood selected */}
            {!selectedMood && activeView === 'home' && trending.length > 0 && (
              <TrendingBanner
                movies={trending}
                onSelect={setSelectedMovie}
                toggleWatchlist={toggleWatchlist}
                isInWatchlist={isInWatchlist}
              />
            )}

            {/* Mood Picker */}
            {activeView !== 'search' && (
              <MoodPicker
                selectedMood={selectedMood}
                onSelectMood={handleSelectMood}
              />
            )}

            {/* Movie Grid */}
            {showGrid && (
              <MovieGrid
                movies={movies}
                loading={loading}
                onSelectMovie={setSelectedMovie}
                toggleWatchlist={toggleWatchlist}
                isInWatchlist={isInWatchlist}
                title={gridTitle}
                subtitle={selectedMood ? selectedMood.description : `${movies.length} film ditemukan`}
                mood={selectedMood}
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </main>

      <Footer />

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
          onSelectMovie={setSelectedMovie}
        />
      )}
    </>
  );
}
