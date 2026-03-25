# Arvinime 🎌

A full-stack anime streaming website built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion.

## Features

### User Features
- 🎬 Homepage with banner slider, recent updates, ongoing, top rated & movies sections
- 📺 Anime detail pages with synopsis, genres, ratings, episode list
- ▶️ Video player with **360p / 720p / 1080p** resolution switching
- 🌐 Multi-server support (Google Drive & Top4Top)
- 🔍 Search & filter by title, genre, type, status
- ⭐ User ratings (1–10 stars, stored locally)
- 📌 Watchlist with status tags (Watching / Completed / Plan to Watch / Dropped)
- 🔖 Bookmarks
- ⏱️ Continue Watching with progress tracking
- 🤝 "More Like This" recommendations
- ⏭️ Auto Next Episode toggle
- 📱 Fully responsive mobile-first dark UI
- 🗺️ Auto-generated sitemap for SEO
- 📊 View count tracking

### Admin Features (`/admin`)
- 🔐 Secure login (JWT-based token stored in cookie)
- 📊 Dashboard with stats and content breakdown charts
- ✏️ Full CRUD for Anime, Episodes, Banners
- 📦 **Bulk episode input** — generate N episodes at once
- 🔗 MAL/AniList URL import (auto-fills title & slug)
- 🎨 Banner management with anime linking
- 📈 Stats page with top-viewed anime & recent activity

---

## Setup

### 1. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Run development server
\`\`\`bash
npm run dev
\`\`\`
Visit [http://localhost:3000](http://localhost:3000)

### 3. Admin Panel
Visit [http://localhost:3000/admin](http://localhost:3000/admin)

**Default credentials:**
- Username: `admin`
- Password: `arvinime2024`

> Change these in `/src/lib/auth.ts` or set env vars.

---

## Environment Variables

Create a `.env.local` file:

\`\`\`env
# Admin credentials (optional, defaults shown)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=arvinime2024
AUTH_SECRET=your-secret-key-here

# Site URL for sitemap
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Enable ad slots (optional)
NEXT_PUBLIC_ADS_ENABLED=false
\`\`\`

---

## Project Structure

\`\`\`
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── anime/[slug]/         # Anime detail
│   ├── watch/[animeId]/[ep]/ # Video player
│   ├── search/               # Search & filter
│   ├── bookmarks/            # Saved anime
│   ├── history/              # Watch history
│   ├── admin/                # Admin dashboard
│   │   ├── login/
│   │   ├── anime/
│   │   ├── episodes/
│   │   ├── banners/
│   │   └── stats/
│   └── api/                  # API routes
│       ├── anime/
│       ├── episode/
│       ├── banner/
│       └── auth/
├── components/
│   ├── ui/                   # Shared components
│   ├── admin/                # Admin forms
│   └── player/               # Video player
├── data/                     # JSON database
│   ├── anime.json
│   ├── episode.json
│   └── banner.json
├── lib/
│   ├── db.ts                 # Database helpers
│   └── auth.ts               # Auth utilities
└── types/
    └── index.ts              # TypeScript types
\`\`\`

---

## Adding Video Sources

In the admin panel under **Episodes**, each episode supports:

| Resolution | Server 1 | Server 2 |
|------------|----------|----------|
| 360p | GDrive embed URL | Top4Top URL |
| 720p | GDrive embed URL | Top4Top URL |
| 1080p | GDrive embed URL | Top4Top URL |

**Google Drive embed format:**
\`https://drive.google.com/file/d/FILE_ID/preview\`

**Top4Top format:**
\`https://top4top.io/player/FILE_ID\`

---

## Deployment (Vercel)

\`\`\`bash
npm run build
vercel deploy
\`\`\`

> **Note:** The JSON database (`src/data/*.json`) works for development and small deployments. For production at scale, migrate to a real database (PostgreSQL, MongoDB, etc.) using the same `db.ts` interface.

---

## Ad Slots

Ad slots are disabled by default. To enable:

1. Set `NEXT_PUBLIC_ADS_ENABLED=true` in `.env.local`
2. Edit `src/components/ui/AdSlot.tsx` and replace the placeholder div with your ad network code
3. Import `<AdSlot />` anywhere in your pages

---

## License

For educational purposes. All anime content belongs to their respective owners.
