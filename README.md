Store Rating Web App

A full-stack web application to submit and manage ratings for stores with role-based access.

Technologies

Backend: Express.js, JWT

Database: PostgreSQL

Frontend: React.js, CSS, JavaScript

Features

Admin: Manage users & stores, view dashboards with stats, apply filters, view user/store details.

Normal User: Sign up, login, update password, view/search stores, submit/modify ratings.

Store Owner: Login, update password, view user ratings, see average store rating.

Form Validations

Name: 20–60 characters

Address: max 400 characters

Password: 8–16 characters, 1 uppercase & 1 special char

Email: valid email format

Default Logins

Admin:sudharshan2003@gmail.com/ Suda@123

Owner: sateesh2003@gmail.com / Satheesh@123

User: shekhar2003@gmail.com / Shekhar@123

Run Locally
npm install
cd frontend && npm install
npm run dev   # backend
npm start     # frontend


Access the app at http://localhost:3000
