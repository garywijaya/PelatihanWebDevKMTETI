import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ activeView, setActiveView, watchlistCount, searchQuery, setSearchQuery, onSearch }) {
  const [inputVal, setInputVal] = useState(searchQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchQuery(inputVal.trim());
      onSearch(inputVal.trim());
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => setActiveView('home')}>
          <span className="logo-icon">🎬</span>
          <span className="logo-text">Cine<em>Match</em></span>
        </button>

        <form className="navbar-search" onSubmit={handleSubmit}>
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Cari film apapun..."
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
          />
          <button type="submit" className="search-btn">Cari</button>
        </form>

        <div className="navbar-actions">
          <button
            className={`nav-btn ${activeView === 'home' ? 'active' : ''}`}
            onClick={() => setActiveView('home')}
          >
            Beranda
          </button>
          <button
            className={`nav-btn ${activeView === 'watchlist' ? 'active' : ''}`}
            onClick={() => setActiveView('watchlist')}
          >
            Watchlist
            {watchlistCount > 0 && <span className="badge">{watchlistCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
