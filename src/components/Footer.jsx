import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🎬 Cine<em>Match</em></span>
          <p>Temukan film yang pas buat mood kamu.</p>
        </div>
        <div className="footer-credit">
          <p>Data film dari <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">The Movie Database (TMDB)</a></p>
          <p className="footer-note">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          <p className="footer-note">Made by Gary 2026 (Pelatihan Web Dev 2 KMTETI 2026)</p>
        </div>
      </div>
    </footer>
  );
}
