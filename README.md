# ClinicFlow

Digital clinic queue management — replace paper token slips and shouting with real-time visibility and patient notifications.

## Problem

76% of India's 1.5 million clinics still run on paper token slips. Patients wait 2–3 hours with zero visibility. ClinicFlow gives every role a live view of the queue.

## Features

- **Reception Desk** — Issue tokens with visit reason & priority, call next patient, manage the live queue
- **Doctor Dashboard** — See current patient, queue length, and served count
- **Patient Tracker** — Track token position, estimated wait, browser notifications + warning sound when called
- **Display Board** — Full-screen waiting room view (now serving + up next)
- **Real-time updates** — Queue increases when tokens are added, decreases when consultations complete (WebSocket)
- **Emergency priority** — Emergency patients jump to the front of the queue
- **Call alert sound** — Warning tone plays on all connected screens when a patient is called

## Project Structure

```
clinicFlow/
├── backend/
│   └── src/
│       ├── config/          # Server configuration
│       ├── controllers/     # HTTP request handlers
│       ├── models/          # Queue data store
│       ├── routes/          # API routes
│       ├── services/        # Business logic
│       ├── socket/          # WebSocket handlers
│       └── index.js         # Entry point
├── frontend/
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── config/          # API & socket URLs
│       ├── hooks/           # useQueue, notifications
│       ├── pages/           # Role-based views
│       ├── services/        # API client
│       └── App.jsx
└── package.json             # Root scripts
```

## Quick Start

### Prerequisites

- Node.js 18+

### Install

```bash
npm run install:all
```

### Run (development)

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Demo Flow

1. Open **Reception** → add a few patients (tokens auto-increment)
2. Open **Patient** in another tab → enter a token number → enable notifications
3. Back at **Reception** → click **Call Next Patient**
4. Patient tab shows a full-screen alert + browser notification
5. **Doctor** dashboard updates in real time; queue count decreases when consultation is completed
6. **Display Board** for the waiting room TV

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/queue` | Full queue state |
| POST | `/api/queue/tokens` | Add patient `{ patientName, visitReason, priority?, phone? }` |
| POST | `/api/queue/call-next` | Call next waiting patient |
| POST | `/api/queue/call/:tokenNumber` | Call specific token |
| POST | `/api/queue/consultation/:n/start` | Start consultation |
| POST | `/api/queue/consultation/:n/complete` | Complete & remove from active queue |
| GET | `/api/queue/tokens/:n` | Get token status + position |

## Tech Stack

- **Backend:** Node.js, Express, Socket.io
- **Frontend:** React 19, Vite, Tailwind CSS 4, React Router

## License

MIT
