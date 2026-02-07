# Outreach Generator

AI-powered cold email generator that scrapes prospect websites and generates personalized outreach using Claude API. Built with Rails 8 API + React 19 frontend.

## Features

- **AI Email Generation** - Claude API generates 3 email variations per prospect (pain point, social proof, direct value prop)
- **Website Scraping** - Nokogiri + HTTParty extract company info (title, description, services, about page)
- **Campaign Management** - Create campaigns with value props, service descriptions, and tone settings
- **Prospect Pipeline** - Track scrape status and generated emails per prospect
- **Bulk Import** - CSV upload for prospect lists
- **Email Drafts** - Review, edit, and manage generated email variations

## How It Works

1. Add prospects with company URL
2. Scrape company website for context
3. Create a campaign with your value prop and tone
4. Generate 3 personalized email variations per prospect using Claude
5. Review and refine drafts

## Tech Stack

**Backend:** Ruby on Rails 8.1, SQLite, Puma, JWT Auth, Anthropic Claude API, Nokogiri, HTTParty

**Frontend:** React 19, Vite 7, Tailwind CSS 4, React Router 6, Axios

**Testing:** RSpec, FactoryBot

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Get JWT token |
| PUT | `/auth/api_key` | Store Claude API key |
| CRUD | `/campaigns` | Campaign management |
| CRUD | `/prospects` | Prospect management |
| POST | `/prospects/:id/scrape` | Scrape company website |
| POST | `/prospects/bulk_import` | CSV import |
| POST | `/prospects/:id/emails/generate` | Generate emails with Claude |

## Setup

```bash
# Backend
cd /path/to/outreach-generator
bundle install
rails db:create db:migrate
ANTHROPIC_API_KEY=your_key rails server -p 3001

# Frontend
cd frontend
npm install
VITE_API_URL=http://localhost:3001 npm run dev
```

## Deploy

Backend deploys to Render (free tier), frontend to Vercel. Set `ANTHROPIC_API_KEY` in Render environment variables. See `render.yaml` for configuration.

## License

MIT
