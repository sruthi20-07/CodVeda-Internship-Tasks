# Task 5 – Authentication and Authorization

## Description
This project implements secure user authentication and authorization using JWT and bcrypt. Routes are protected based on user roles.

## Features
- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- Tokens stored securely using HTTP-only cookies
- Role-based access control (admin/user)
- Protected backend routes

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## API Endpoints
- POST /api/auth/signup – Register a user
- POST /api/auth/login – Login user
- GET /api/auth/dashboard – Protected user route
- GET /api/auth/admin – Admin-only route

## How to Run
1. Install dependencies:
   npm install
2. Start MongoDB
3. Run server:
   node server.js
4. Test APIs using Postman or Thunder Client

## Learning Outcome
- Secure authentication using JWT
- Password hashing and security best practices
- Middleware-based route protection
- Role-based authorization
