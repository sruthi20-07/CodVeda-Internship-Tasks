# Task 6 – Database Integration and CRUD Operations

## Description
This project demonstrates database integration using MongoDB and Mongoose. It performs CRUD operations and establishes relationships between collections.

## Features
- MongoDB integration using Mongoose ORM
- CRUD operations (Create, Read, Update, Delete)
- Relationship between User and Post collections
- Data validation before saving records
- Indexing for optimized queries

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## Database Models
- User – Stores user details
- Post – Stores posts linked to users using ObjectId references

## API Endpoints
- POST /users – Create user
- GET /users – Read users
- PUT /users/:id – Update user
- DELETE /users/:id – Delete user
- POST /posts – Create post
- GET /posts – Read posts with populated user data

## How to Run
1. Install dependencies:
   npm install
2. Start MongoDB
3. Run server:
   node server.js
4. Test APIs using Postman or Thunder Client

## Learning Outcome
- Database schema design
- Implementing relationships between collections
- Performing CRUD operations
- Data validation and indexing
