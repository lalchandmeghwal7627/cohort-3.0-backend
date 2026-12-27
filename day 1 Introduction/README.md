# Day 1 - Introduction to Node.js Server

A beginner-friendly HTTP server built using Node.js' built-in `http` module. This project is part of my Node.js learning journey.

## Features

- Creates a server using `http.createServer()`.
- Handles `GET /` and `GET /about` routes.
- Sends responses in JSON format.
- Uses HTTP status codes (`200` and `404`).
- Uses Nodemon to restart the server automatically during development.

## Tech Stack

- Node.js
- JavaScript (ES Modules)
- HTTP module
- Nodemon

## Project Structure

```text
day-1-introduction/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd day-1-introduction
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm start
```

The server will run at:

```text
http://localhost:5000
```

## Available Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Returns a welcome message |
| GET | `/about` | Returns basic project information |
| GET | Any other route | Returns a 404 response |

## Test the Server

Open these URLs in your browser:

- `http://localhost:5000/`
- `http://localhost:5000/about`

To test an unknown route, open:

- `http://localhost:5000/contact`

## What I Learned

- What a Node.js HTTP server is.
- How to import the built-in `http` module.
- How `http.createServer()` works.
- How to read request URL and method.
- How to send JSON responses with `res.end()`.
- How to set response headers and status codes.
- How to listen for requests on a port.

---

**Learning Journey:** Node.js - Day 1  
**Author:** Lal Chand Meghwal
