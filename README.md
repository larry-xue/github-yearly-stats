# GitHub Yearly Stats

> Generating GitHub statistics for any user, including commits, pull requests, issues, and stars across all repositories.

[![GitHub](https://img.shields.io/badge/GitHub-larry--xue%2Fgithub--yearly--stats-blue)](https://github.com/larry-xue/github-yearly-stats)

## Features

- 📊 **Annual Statistics**: View your GitHub contribution statistics for any year
- 🔍 **Multi-Repository Support**: Automatically aggregates data from all public repositories
- 📈 **Comprehensive Metrics**: 
  - Total commits in the selected year
  - Pull requests created in the selected year
  - Issues opened in the selected year (excluding PRs)
  - Total stars across all repositories

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: GitHub REST API

## Prerequisites

- Node.js 20+ 
- npm, yarn, pnpm, or bun
- (Optional) GitHub Personal Access Token for higher API rate limits

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/larry-xue/github-yearly-stats.git
cd github-yearly-stats
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. (Optional) Configure GitHub Token:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your GitHub Personal Access Token:
```
GITHUB_TOKEN=your_github_token_here
```

To create a GitHub token:
1. Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. No special permissions are required (public read access is sufficient)
4. Copy the token and add it to `.env.local`

**Note**: The application works without a token, but you may encounter rate limiting (60 requests/hour). With a token, the limit increases to 5,000 requests/hour.

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Usage

1. Enter a GitHub username in the input field
2. Select a year from the dropdown (2008 to current year)
3. Click "Search" to fetch statistics
4. View the results displayed in cards:
   - **Commits**: Total commits made in the selected year
   - **Pull Requests**: Total PRs created in the selected year
   - **Issues**: Total issues opened in the selected year (excluding PRs)
   - **Stars**: Total stars across all repositories (current count)

## API

### Endpoint

```
GET /api/github-stats?username={username}&year={year}
```

### Parameters

- `username` (required): GitHub username
- `year` (required): Year to query (2008 to current year + 1)

### Response

```json
{
  "success": true,
  "data": {
    "commits": 1234,
    "pullRequests": 56,
    "issues": 78,
    "stars": 890
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message"
}
```

## How It Works

1. **Repository Fetching**: Retrieves all public repositories for the specified user
2. **Parallel Processing**: Fetches commits, PRs, and issues for all repositories in parallel
3. **Year Filtering**: Filters data by the selected year
4. **Aggregation**: Sums up statistics across all repositories
5. **Star Counting**: Counts total stars across all repositories (current state)

## Rate Limiting

- **Without Token**: 60 requests/hour per IP address
- **With Token**: 5,000 requests/hour per token

The application handles rate limiting gracefully and will display appropriate error messages if limits are exceeded.

## Project Structure

```
github-yearly-stats/
├── app/
│   ├── api/
│   │   └── github-stats/
│   │       └── route.ts          # API route handler
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── github-stats-form.tsx     # Main form component
│   └── stats-card.tsx             # Statistics card component
├── lib/
│   ├── github-api.ts              # GitHub API client
│   ├── types.ts                   # TypeScript type definitions
│   └── utils.ts                   # Utility functions
└── public/                        # Static assets
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Repository

- **GitHub**: [larry-xue/github-yearly-stats](https://github.com/larry-xue/github-yearly-stats)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Data provided by [GitHub API](https://docs.github.com/en/rest)
