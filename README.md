# ⬛ Monochrome Player

A minimalist, multi-page music player with a persistent audio engine, smooth seeking, and subtle interaction details. Built with **React**, **TypeScript**, and **Tailwind CSS**.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

---

## 🎧 Features

- ⚡ **Global Audio Engine** — Music keeps playing seamlessly across route navigation
- 🎚️ **Smooth Seeking** — Custom progress bar with pointer drag and keyboard controls
- 📱 **Responsive Design** — Optimized for both desktop and mobile experiences
- 🎨 **Monochrome UI** — Clean, dark-themed interface with subtle borders and motion
- 🎵 **Queue Management** — Persistent playlist with auto-next functionality
- 🔊 **Volume Control** — Fine-grained volume adjustment (0-100%)
- 🖼️ **Artist Embeds** — Spotify integration for artist/album discovery

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Build Tool | Vite |
| Routing | React Router DOM v7 |
| State | React Context API |
| Icons | SVG |

---

## 📁 Project Structure

```
src/
├── components/          # UI Components
│   ├── AppShell.tsx     # Main layout shell
│   ├── Controls.tsx     # Playback controls
│   ├── LibraryList.tsx  # Queue list
│   ├── Player.tsx       # Main player UI
│   └── ProgressBar.tsx  # Custom seek bar
├── context/
│   └── AudioPlayerContext.tsx  # Global audio state
├── data/
│   └── songs.ts         # Track data
├── pages/               # Route pages
│   ├── Home.tsx
│   ├── Player.tsx
│   ├── Library.tsx
│   ├── ArtistDanielCaesar.tsx
│   ├── ArtistLanaDelRey.tsx
│   └── AlbumDrake.tsx
└── assets/              # Static assets (covers)
```

---

## 📄 License

MIT License — feel free to use this project for personal or commercial purposes.

---

<p align="center">
  🎵 Built with focus. Play with intention. ⚫
</p>
