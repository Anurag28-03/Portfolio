# Anurag Ravula — Full-Stack & Applied AI/ML Portfolio

A full-stack portfolio starter with a React/Vite frontend, Express API, MongoDB models, JWT-protected admin routes, project case studies and recruiter contact inbox.

## Requirements
- Node.js 20+
- MongoDB Atlas or local MongoDB

## Setup
1. Copy `server/.env.example` to `server/.env` and fill in the values.
2. From the project root run `npm install`, `npm install --prefix server`, and `npm install --prefix client`.
3. Run `npm run dev`.
4. Frontend: http://localhost:5173 — API: http://localhost:5000/api/v1

## Create the first admin
Run from `server/` after setting `MONGO_URI` and `ADMIN_EMAIL` / `ADMIN_PASSWORD`:

```bash
npm run seed:admin
```

The seed script creates the admin only if that email does not already exist. Use a strong password and change it through your deployment secrets; never commit `.env`.

## Deployment notes
- Deploy `client` as a static Vite site and set `VITE_API_URL` to your deployed API base URL (for example `https://api.example.com/api/v1`).
- Deploy `server` on a Node host and configure the environment variables.
- Set `CLIENT_ORIGIN` to the exact deployed frontend origin.
- Configure Cloudinary credentials to enable image uploads. Without Cloudinary, project creation accepts an existing `imageUrl`.
- Use HTTPS in production. The API uses secure, HTTP-only cookies for admin sessions; the bearer token response is also provided for API clients.

## Included API
Public: `GET /projects`, `GET /projects/:slug`, `GET /experience`, `POST /contact`, `GET /health`.
Admin: `POST /auth/login`, `POST /projects`, `PUT /projects/:id`, `DELETE /projects/:id`, `GET /messages`, `PATCH /messages/:id/read`.

## Accuracy note
The initial portfolio content is editable seed data. Review all dates, project descriptions, technologies and links before publishing. No fabricated latency, accuracy, traffic or business-impact metrics are included.

## Seed starter portfolio content
After configuring the server environment, run `npm run seed:portfolio --prefix server` from the repository root. This inserts starter project and experience records without overwriting existing records. Review every entry and replace placeholder cover images / descriptions before making the site public.

## Resume
Place your reviewed resume PDF at `client/public/Anurag-Ravula-Resume.pdf` so the navbar's Download CV link works. The file is intentionally not fabricated or included.
