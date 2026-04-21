import { useState, useEffect } from 'react';

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cinematch_watchlist') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cinematch_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    setWatchlist(prev => {
      if (prev.find(m => m.id === movie.id)) return prev;
      return [movie, ...prev];
    });
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(prev => prev.filter(m => m.id !== id));
  };

  const isInWatchlist = (id) => watchlist.some(m => m.id === id);
  const toggleWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) removeFromWatchlist(movie.id);
    else addToWatchlist(movie);
  };

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, toggleWatchlist };
}
