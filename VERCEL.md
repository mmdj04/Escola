# Frappe Education Frontend - Standalone Deployment

This is a **standalone** version of the Frappe Education Student Portal that runs on Vercel without requiring a Frappe backend.

## Features

- ✅ Fully functional SPA with mock data
- ✅ No backend dependency required
- ✅ Uses frappe-ui components (open source)
- ✅ Ready for Vercel deployment
- ✅ Can be connected to any backend API later

## Quick Deploy to Vercel

### Option 1: Vercel CLI

```bash
cd frontend
npm i -g vercel
vercel
```

### Option 2: Vercel Dashboard

1. Push to GitHub/GitLab/Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import repository
4. Set **Root Directory** to `frontend`
5. Deploy

## Local Development

```bash
cd frontend
yarn install
yarn dev
```

Opens at `http://localhost:8080`

## Architecture

```
┌─────────────────────────────────────────┐
│  Vercel (Frontend)                      │
│  Vue.js SPA + frappe-ui                 │
│  Mock Data (no backend required)        │
└─────────────────────────────────────────┘
```

## Customization

### Adding Real Backend

To connect to your own backend API:

1. Edit `src/main.js`
2. Replace the mock `frappeRequest` with your API calls
3. Update mock data responses in `getMockData()` function

### Modifying Mock Data

Edit the `getMockData()` function in `src/main.js` to customize:
- Student information
- Course schedules
- Grades
- Fees/invoices
- Attendance records

## Build Configuration

- **Build Command:** `yarn build`
- **Output Directory:** `dist`
- **Framework:** Vue 3 + Vite
- **UI Library:** frappe-ui (open source)

## Tech Stack

- Vue 3 (Composition API)
- Vite
- Pinia (State Management)
- Vue Router
- frappe-ui (UI Components)
- Tailwind CSS
- Qalendar (Calendar component)
