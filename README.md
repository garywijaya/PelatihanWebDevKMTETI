# 🎬 CineMatch — Find Your Perfect Film (UNTUK README INI DIBANTU OLEH CLAUDE.AI)

> Temukan film yang pas buat mood kamu, powered by TMDB API.

## ✨ Fitur

- 🎭 **Mood-Based Discovery** — Pilih mood (galau, hype, chill, horror, dll) → dapat rekomendasi film yang sesuai
- 🔥 **Trending Banner** — Hero carousel otomatis dari film trending minggu ini
- 🔍 **Search** — Cari film apapun secara real-time
- 📋 **Detail Film** — Poster, sinopsis, cast, trailer YouTube, film serupa
- 📌 **Watchlist** — Simpan film favorit, tersimpan di browser (localStorage)
- 📱 **Responsive** — Tampilan optimal di desktop & mobile

## 🛠️ Tech Stack

- ⚛️ React 18 + Vite
- 🎨 Vanilla CSS (custom design system)
- 🎬 TMDB REST API (public, tanpa token)
- 💾 localStorage untuk watchlist

---

## 🚀 Cara Menjalankan

### 1. Install Node.js
Download dari: https://nodejs.org (pilih versi LTS)

Verifikasi instalasi:
```bash
node --version
npm --version
```

### 2. Masuk ke folder proyek
```bash
cd cinematch
```

### 3. Install dependencies
```bash
npm install
```

### 4. Jalankan development server
```bash
npm run dev
```

Buka browser: **http://localhost:5173**

---

## 🌐 Deploy ke Vercel (Gratis)

### Cara 1: Via GitHub (Direkomendasikan)

1. Push ke GitHub:
```bash
git init
git add .
git commit -m "feat: initial CineMatch app"
git branch -M main
git remote add origin https://github.com/USERNAME/cinematch.git
git push -u origin main
```

2. Buka https://vercel.com → Sign in dengan GitHub
3. Klik **"New Project"** → Import repository `cinematch`
4. Klik **"Deploy"** — selesai! ✅

### Cara 2: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

---

## 📁 Struktur Proyek

```
cinematch/
├── public/
│   └── clapperboard.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css
│   │   ├── MoodPicker.jsx / .css
│   │   ├── MovieCard.jsx / .css
│   │   ├── MovieGrid.jsx / .css
│   │   ├── MovieModal.jsx / .css
│   │   ├── TrendingBanner.jsx / .css
│   │   ├── WatchlistPage.jsx / .css
│   │   └── Footer.jsx / .css
│   ├── hooks/
│   │   └── useWatchlist.js
│   ├── utils/
│   │   └── tmdb.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 📜 Lisensi API

Data film disediakan oleh [The Movie Database (TMDB)](https://www.themoviedb.org).
This product uses the TMDB API but is not endorsed or certified by TMDB.
