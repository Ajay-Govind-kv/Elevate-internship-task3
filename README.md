# Book Management REST API

A simple REST API built with **Node.js** and **Express** to perform CRUD operations on books.
Data is stored **in memory** (no database), so it resets whenever the server restarts.

## Setup

npm install
npm start
Server runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint   | Description         | Success Code |
| ------ | ---------- | ------------------- | ------------ |
| GET    | /books     | Get all books       | 200          |
| GET    | /books/:id | Get a single book   | 200          |
| POST   | /books     | Add a new book      | 201          |
| PUT    | /books/:id | Update a book by ID | 200          |
| DELETE | /books/:id | Delete a book by ID | 200          |

Errors: `400` for invalid input, `404` when a book/route isn't found, `500` for server errors.

## Example requests

# Get all books

http://localhost:3000/books

# Add a book

POST http://localhost:3000/books

# Update a book

PUT http://localhost:3000/books/1 -H

# Delete a book

DELETE http://localhost:3000/books/1

## Concepts used

REST API, Express routing, HTTP methods, JSON parsing (`express.json()`), custom middleware, status codes, error handling.
