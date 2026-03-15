# Synapsis Backend

## Setup
1. Copy `.env.example` to `.env` and fill values.
2. Install deps:
   `npm install`
3. Run Prisma:
   `npm run prisma:generate`
   `npm run prisma:migrate`
4. Start dev server:
   `npm run dev`

## Docker
- Build: `docker build -t synapsis-backend ./backend`
- Run: `docker run -p 4000:4000 --env-file ./backend/.env synapsis-backend`

## API (MVP)
- `POST /auth/register`
- `POST /auth/login`
- `GET /me`
- `PUT /me`
- `PUT /me/profile`
- `GET /users`
- `GET /users/:id`
- `GET /likes`
- `POST /likes/:targetUserId`
- `GET /chats`
- `POST /chats/:userId`
- `GET /chats/:chatId/messages`
- `POST /chats/:chatId/messages`
- `GET /events`
- `POST /events`
- `POST /events/:id/join`
- `POST /uploads/avatar`
