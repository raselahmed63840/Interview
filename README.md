# UrbanOps — Smart City Operations Dashboard

A small full-stack coding assessment project for monitoring city operations: traffic, parking, and mobile-network incidents.

## Tech stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Charts: Recharts
- Data source: Local JSON files
- Styling: Plain responsive CSS

## Features completed
- Four summary cards: total incidents, critical incidents, parking lots above 90%, and network towers down/degraded.
- Two data visualizations: incidents by type and incidents by severity.
- Readable incident table with severity/status badges.
- Working filters: type, severity, status, and zone.
- Role selector: Admin, Traffic Officer, Parking Manager, Network Engineer, and Public Viewer.
- Backend role filtering and public-field sanitization.
- Two main APIs:
  - `GET /api/summary?role=admin`
  - `GET /api/incidents?role=admin&type=traffic&severity=critical&status=open&zone=Farmgate`
- Parking and network operational panels.

## Project structure
```text
urbanops-assessment/
├── client/                 # React frontend
├── server/                 # Express backend
├── README.md
├── ai_usage.md
└── system_design.md
```

## How to run

### 1. Run backend
```bash
cd server
npm install
npm run dev
```
Backend starts at `http://localhost:5000`.

### 2. Run frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## API behavior

### `GET /api/summary?role=<role>`
Returns summary counts plus role-appropriate parking and network details.

### `GET /api/incidents?role=<role>&type=<type>&severity=<severity>&status=<status>&zone=<zone>`
Returns filtered, role-appropriate incident data.

For `role=public`, the backend removes `affectedPeople` and `internalNote` from every incident response. This prevents sensitive fields from reaching the frontend.

## UI choices
- Red is used for critical severity; orange for high; yellow/blue for medium; green/gray for low.
- The layout uses a clear dashboard hierarchy: role selector, key summary, charts, filters, table, then operational detail panels.
- Cards and tables collapse responsively for smaller screens.

## Known limitations
- This is a prototype using local JSON files instead of a database.
- Role selection is simulated; a real product would use authentication and signed access tokens.
