# ClientFlow CRM Dashboard

A full-stack CRM dashboard built with the MERN stack (MongoDB, Express, React, Node.js). It tracks clients, a sales pipeline, daily tasks, and revenue — the kind of internal tool a small sales team uses every day.

> **Portfolio demo project.** Built as a demonstration of full-stack development skills. All names, companies, and figures are sample demo data; this was not built for a client.

![ClientFlow CRM dashboard](docs/screenshot.png)

## Features

- **Dashboard KPIs** — total revenue, active clients, open deals, and conversion rate with trend sparklines
- **Revenue chart** — monthly revenue with 3M / 6M / 12M range toggle (SVG, no chart library)
- **Client management** — searchable, filterable client table (All / Active / Lead / At Risk), add-client form, CSV export
- **Sales pipeline** — deal count and value grouped by stage (New Lead → Closing)
- **Task list** — priorities, due times, and a live completion progress bar
- **Authentication** — JWT login with bcrypt-hashed passwords and protected API routes
- **REST API** — full CRUD for clients, deals, and tasks, plus aggregation-based stats endpoints

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Axios, Vite |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcryptjs |

## Project Structure

```
01-mern-clientflow-crm/
├── preview/                 # Zero-install interactive demo (open index.html)
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── components/      # Sidebar, KpiCard, RevenueChart, ClientsTable, Pipeline, TaskList
│       ├── pages/           # Dashboard, Login
│       └── services/api.js  # Axios instance + API modules
└── server/                  # Express REST API
    └── src/
        ├── config/db.js     # MongoDB connection
        ├── models/          # User, Client, Deal, Task (Mongoose schemas)
        ├── routes/          # auth, clients, deals, tasks, stats
        ├── middleware/      # JWT auth guard, error handling
        └── seed.js          # Demo data seeder
```

## How to Run

### Quick preview (no install)

Open `preview/index.html` in any browser. Search, status filters, chart range toggle, task checkboxes, add-client modal, and CSV export all work with local sample data.

### Full stack

Requires Node.js 18+ and a running MongoDB (local or Atlas).

```bash
# 1. API server
cd server
cp .env.example .env        # set MONGO_URI and JWT_SECRET
npm install
npm run seed                # creates demo user + sample data
npm run dev                 # http://localhost:5000

# 2. React client (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

Demo login after seeding: `demo@clientflow.app` / `demo1234`

### API overview

| Endpoint | Description |
|---|---|
| `POST /api/auth/register` · `POST /api/auth/login` | Create account / sign in (returns JWT) |
| `GET /api/clients?search=&status=` | List clients with search, filter, pagination |
| `POST / PUT / DELETE /api/clients/:id` | Create, update, delete a client |
| `GET /api/deals/pipeline` | Deal count + value per pipeline stage |
| `PATCH /api/deals/:id/stage` | Move a deal to another stage |
| `GET /api/tasks` · `PATCH /api/tasks/:id/toggle` | List tasks / mark done |
| `GET /api/stats/overview` · `GET /api/stats/revenue?months=12` | Dashboard KPIs and chart data |

## LinkedIn Project Entry

**Name:** ClientFlow CRM Dashboard — MERN Stack (Demo Project)

**Description:** A full-stack CRM dashboard demo built with MongoDB, Express, React, and Node.js, featuring JWT authentication, client management with search and status filters, a sales pipeline view, task tracking, and revenue analytics. Built as a portfolio project to demonstrate REST API design, Mongoose data modelling, and a polished React dashboard UI.

**Skills:** MERN Stack · React.js · Node.js · Express.js · MongoDB · REST APIs
