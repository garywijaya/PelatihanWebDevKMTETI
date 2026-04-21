import { MOOD_PROFILES } from '../utils/tmdb';
import './MoodPicker.css';

export default function MoodPicker({ selectedMood, onSelectMood }) {
  return (
    <section className="mood-section">
      <div className="mood-hero">
        <div className="mood-hero-tag">✦ Mood-Based Discovery</div>
        <h1 className="mood-hero-title">
          Lagi ngerasa<br />
          <em>gimana hari ini?</em>
        </h1>
        <p className="mood-hero-sub">
          Pilih mood kamu, CineMatch akan cariin film yang paling pas buat kamu tonton sekarang.
        </p>
      </div>

      <div className="mood-grid">
        {MOOD_PROFILES.map((mood, i) => (
          <button
            key={mood.id}
            className={`mood-card ${selectedMood?.id === mood.id ? 'mood-card--active' : ''}`}
            onClick={() => onSelectMood(mood)}
            style={{
              '--mood-color': mood.color,
              animationDelay: `${i * 80}ms`
            }}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-label">{mood.label}</span>
            <span className="mood-desc">{mood.description}</span>
            <span className="mood-arrow">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}
