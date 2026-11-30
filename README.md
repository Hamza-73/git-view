<p align="center">
  <img src="src/app/icon.svg" alt="git-view" width="64" height="64" />
</p>

<h1 align="center">git-view</h1>

<p align="center">GitHub stats, without the noise.</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4-0E7490?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /></a>
  <a href="https://next-auth.js.org/"><img src="https://img.shields.io/badge/NextAuth.js-4-1A7F37?style=flat-square" alt="NextAuth.js 4" /></a>
  <a href="https://docs.github.com/en/rest"><img src="https://img.shields.io/badge/GitHub_REST_API-v3-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub REST API" /></a>
</p>

git-view is a small, focused GitHub analytics app. It reads a public GitHub profile through the REST API and presents repositories, stars, forks, language distribution, a year of contributions, and recent public activity.

There is no database, no tracking, and no generated commentary. Every number shown comes directly from GitHub.

## Features

| | Feature | Details |
| :---: | --- | --- |
| <img src="https://api.iconify.design/lucide:folder-search.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Repository browser** | Search by name or description, filter by primary language, and sort by stars, forks, last update, or name. |
| <img src="https://api.iconify.design/lucide:languages.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Language mix** | Repositories counted by primary language and rendered as a single percentage bar with a legend. |
| <img src="https://api.iconify.design/lucide:star.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Stars and forks** | Totals across all public repositories, including private repositories when signed in. |
| <img src="https://api.iconify.design/lucide:grid-3x3.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Contribution heatmap** | A full year of GitHub contributions displayed as one matrix. |
| <img src="https://api.iconify.design/lucide:activity.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Recent activity** | Pushes, stars, forks, issues, and repository creation, ordered newest first. |
| <img src="https://api.iconify.design/lucide:link.svg?color=%233fb950&width=18" width="18" height="18" alt="" /> | **Public profiles** | Every profile has a shareable URL. Public accounts can be viewed without signing in. |

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15, App Router |
| UI | React 19, Tailwind CSS 4, Radix UI primitives |
| Authentication | NextAuth.js with GitHub OAuth |
| Data | GitHub REST API v3 |
| Typography | Geist Sans and Geist Mono |
| Icons | Lucide |
| Contribution chart | [ghchart.rshah.org](https://ghchart.rshah.org/) |

## Getting started

### Prerequisites

- Node.js 18.18 or newer
- A GitHub OAuth app

### Install

```bash
git clone https://github.com/Hamza-73/git-view.git
cd git-view
npm install
```

### Configure

Create a `.env` file in the project root:

```env
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_key
```

Create the OAuth app at [GitHub Developer Settings](https://github.com/settings/developers) and set the callback URL to:

```text
http://localhost:3000/api/auth/callback/github
```

| Variable | Required | Description |
| --- | :---: | --- |
| `GITHUB_ID` | Yes | GitHub OAuth app client ID |
| `GITHUB_SECRET` | Yes | GitHub OAuth app client secret |
| `NEXTAUTH_URL` | Yes | Base URL of the application |
| `NEXTAUTH_SECRET` | Yes | Random string used to sign sessions |

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run the linter |

## How it works

Data is fetched in the browser from the GitHub REST API:

```text
GET /users/{username}
GET /users/{username}/repos?per_page=100&sort=updated
GET /users/{username}/events?per_page=10
```

Public requests are limited by GitHub to 60 requests per hour. Signing in raises the limit to 5,000 requests per hour and unlocks private repository data. The contribution chart is rendered by ghchart.rshah.org from GitHub's public contribution data.

Theme preference and recent searches are stored in `localStorage`. No profile data is stored anywhere.

## Project structure

```text
src/
  app/
    api/auth/          NextAuth route
    dashboard/         Signed-in dashboard
    search/            Profile search
    user/[username]/   Public profile
  components/
    landing/           Home page sections
    layout/            Navbar, footer, logo
    stats/             Profile, repository card, search bar
    ui/                Radix based primitives
  lib/                 Utilities
```

## Notes

- git-view is not affiliated with GitHub, Inc.
- Public profiles work without signing in. GitHub OAuth is only required for private repositories and the higher rate limit.
