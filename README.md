# 🔍 RepoCheck

A professional-grade GitHub repository discovery tool built with Next.js 15. Explore, search, and sort repositories across the entire GitHub ecosystem with a native GitHub aesthetic.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker)

## Features

- **GitHub Primer Design System** — Clean, high-contrast UI matching native GitHub aesthetics
- **Authenticated Search** — Sign in via GitHub OAuth for higher API rate limits (30 req/min vs 10)
- **Multi-sort** — Sort by stars, forks, or last updated
- **Paginated Results** — Navigate up to 1,000 results (67 pages × 15 per page)
- **Dark Mode** — System-aware with manual toggle
- **Dockerized** — Multi-stage Alpine build for production deployment

## Quick Start

### Prerequisites

- Node.js 20+
- A [GitHub OAuth App](https://github.com/settings/developers)
  - **Homepage URL:** `http://localhost:3000`
  - **Authorization callback URL:** `http://localhost:3000/api/auth/callback/github`

### 1. Clone & Install

```bash
git clone https://github.com/your-user/repocheck.git
cd repocheck
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your GitHub OAuth credentials:

```env
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
NEXTAUTH_SECRET=$(openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000
```

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker Deployment

### Build & Run

```bash
# Copy env file
cp .env.example .env

# Edit .env with your credentials, then:
docker compose up --build -d
```

### Build Manually

```bash
docker build \
  --build-arg NEXTAUTH_URL=http://localhost:3000 \
  --build-arg NEXTAUTH_SECRET=your_secret \
  --build-arg GITHUB_CLIENT_ID=your_id \
  --build-arg GITHUB_CLIENT_SECRET=your_secret \
  -t repocheck .

docker run -p 3000:3000 repocheck
```

## Architecture

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # NextAuth handler
│   │   └── search/route.ts              # GitHub Search proxy
│   ├── login/page.tsx                   # Login page
│   ├── layout.tsx                       # Root layout
│   └── page.tsx                         # Home / Explore
├── components/
│   ├── ExplorePage.tsx                  # Main search interface
│   ├── Header.tsx                       # Global header + search bar
│   ├── Pagination.tsx                   # Page navigation
│   ├── Providers.tsx                    # TanStack Query + Theme + Auth
│   ├── RepositoryCard.tsx               # Repository display card
│   ├── Skeleton.tsx                     # Loading skeletons
│   └── SortBar.tsx                      # Sort controls
├── lib/
│   ├── auth.ts                          # NextAuth config
│   ├── github.ts                        # GitHub API helpers
│   └── types.ts                         # TypeScript interfaces
└── styles/
    └── globals.css                      # Global styles + Primer tokens
```

## API Rate Limits

| Mode            | Limit                   |
| :-------------- | :---------------------- |
| Unauthenticated | 10 search requests/min  |
| Authenticated   | 30 search requests/min  |

## Tech Stack

- **Next.js 15** (App Router, standalone output)
- **Auth.js / NextAuth** (GitHub OAuth)
- **TanStack Query** (client-side data fetching + caching)
- **Tailwind CSS** (GitHub Primer palette)
- **Lucide React** (icons)
- **Docker** (multi-stage Alpine build)

## License

MIT
