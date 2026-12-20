# CareBook - Online Doctor Appointment Booking Website
React + Tailwind CSS (frontend), Node.js + Express + MongoDB (backend)

## Setup (first time)
1. Database: create a free cluster on https://www.mongodb.com/atlas, add a database user,
   allow your IP under Network Access, and copy the Node.js connection string.
2. Backend:
       cd backend
       npm install
       copy .env.example .env      (Mac/Linux: cp .env.example .env)
   Open .env, paste the connection string in MONGO_URI (put your password in it, and add
   /carebook before the "?"), and change JWT_SECRET and ADMIN_PASSWORD.
3. Frontend (second terminal):
       cd frontend
       npm install

## Run (every time)
- Terminal 1:  cd backend   then  npm run dev
- Terminal 2:  cd frontend  then  npm run dev
- Open http://localhost:5173

Admin login: the ADMIN_EMAIL and ADMIN_PASSWORD from .env. Add doctors from the Dashboard first.

## Deployment (one server, for example Render)
- Build command: cd frontend && npm install && npm run build && cd ../backend && npm install
- Start command: cd backend && npm start
- Add the .env values as environment variables.
