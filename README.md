# 🚀 Git View - GitHub Analytics & Repository Metrics Dashboard

**Git View** is a modern, responsive web application that provides deep analytical insights into your GitHub repositories, programming language distribution, contribution graphs, and recent public activity.

---

## ✨ Features

- 🔑 **GitHub OAuth Authentication**: Sign in securely with your GitHub account to access private & public repository analytics with expanded API rate limits.
- 📊 **User Profile Analytics**: View follower count, following count, account age, location, company, and website links.
- 📈 **Annual Contribution Graph**: Dynamic heatmap visualization of your contribution history over the past year.
- 🗂️ **Interactive Repository Browser**:
  - Filter repositories instantly by name or description.
  - Filter by programming language.
  - Sort by Most Stars, Most Forks, Recently Updated, or Alphabetical order.
- 💻 **Language Breakdown**: Percentage breakdown of the languages used across your repositories.
- ⚡ **Recent Activity Feed**: Real-time timeline of commits, stars, forks, and repository creations.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide React Icons](https://lucide.dev/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/) (GitHub Provider)
- **API**: GitHub REST API

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory and add your GitHub OAuth App credentials:

```env
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_key
```

> **Note**: You can create a GitHub OAuth App by visiting [GitHub Developer Settings](https://github.com/settings/developers). Set the Callback URL to `http://localhost:3000/api/auth/callback/github`.

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start using Git View.

### 3. Production Build

To build the project for production:

```bash
npm run build
npm start
```
