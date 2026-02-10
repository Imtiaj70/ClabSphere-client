ClubSphere

Membership & Event Management Platform for Local Clubs

🔗 Live Site

👉 Live URL: https://your-live-site-link.com

📌 Project Purpose

ClubSphere is a full-stack web application designed to help people discover, join, and manage local clubs and events. It connects members, club managers, and admins on one platform with secure authentication, role-based dashboards, and Stripe payment integration.

The goal is to simplify club management while providing a smooth experience for members who want to join clubs and participate in events.

🚀 Key Features
🌐 Public Features

Browse approved local clubs

View upcoming club events

Search clubs by name

Filter clubs by category

Sort clubs by fee or newest

View detailed club and event pages

Responsive design for mobile, tablet, and desktop

🔐 Authentication

Firebase Authentication (Email/Password + Google)

Password validation with React Hook Form

JWT issued from backend after login

Private routes with auth state persistence

Secure Firebase & MongoDB credentials using environment variables

👤 Member Features

Join free or paid clubs

Secure membership payment via Stripe

Register for club events (free or paid)

Member dashboard with:

Joined clubs

Registered events

Payment history

🧑‍💼 Club Manager Features

Create and manage clubs

Set membership fee (free or paid)

Create, update, and delete events

View club members and event registrations

See revenue overview from memberships and events

🛡️ Admin Features

Admin dashboard with platform overview

Approve or reject club registration requests

Manage users and roles

Monitor all clubs, events, and payments

View platform statistics and charts

🧭 User Roles

Admin – Full control over platform

Club Manager – Manages clubs and events

Member – Joins clubs and events

🧱 Tech Stack
Frontend

React

React Router

Firebase Authentication

React Hook Form

TanStack Query

Tailwind CSS

DaisyUI

Framer Motion

SweetAlert / Toast notifications

Backend

Node.js

Express.js

MongoDB

Firebase Admin SDK (Token Verification)

Stripe (Test Mode)

JWT

CORS

📦 Important NPM Packages
Client

react

react-router-dom

firebase

react-hook-form

@tanstack/react-query

framer-motion

sweetalert2

axios

tailwindcss

daisyui

Server

express

mongodb

cors

dotenv

jsonwebtoken

stripe

firebase-admin

🗂️ Database Collections

users

clubs

memberships

events

eventRegistrations

payments

Each collection is designed with clear relationships and role-based access.

🔒 Security

Firebase config keys secured using environment variables

MongoDB credentials secured using environment variables

Firebase token verification middleware on backend

Role-based API protection

🧪 Admin Test Credentials
Admin Email: admin@clubsphere.com
Admin Password: Admin123

📁 Repositories

Client Repo: https://github.com/your-username/clubsphere-client

Server Repo: https://github.com/your-username/clubsphere-server

✅ Deployment Checklist

No CORS, 404, or reload errors

Firebase authorized domains added

Private routes persist on reload

Server APIs working in production

👨‍💻 Author

Project Name: ClubSphere
Type: Full-Stack MERN Application





