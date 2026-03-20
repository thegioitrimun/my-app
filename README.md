# My App

React + Vite (Frontend) · Node.js/Express (Backend) · Supabase

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, React Router, Axios, TanStack Query |
| Backend | Node.js, Express, Supabase |
| Database | Supabase (PostgreSQL) |
| Linting | ESLint flat config |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# 3. Start development
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:3000

## Project Structure

```
├── frontend/           # React + Vite SPA
│   └── src/
│       ├── features/   # Feature-based modules (auth, home, profile...)
│       ├── components/ # Shared UI, layout, common components
│       ├── lib/       # Supabase client, utilities
│       ├── hooks/     # Custom React hooks
│       └── routes/    # Route definitions
└── backend/            # Node.js + Express API
    └── src/
        ├── config/    # Environment, Supabase config
        ├── controllers/
        ├── db/        # Database helpers
        ├── middlewares/
        ├── routes/
        ├── services/
        └── utils/
```

## Environment Variables

### Frontend (.env)
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=http://localhost:3000/api
```

### Backend (.env)
```
PORT=3000
NODE_ENV=development
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
FRONTEND_URL=http://localhost:5173
```
