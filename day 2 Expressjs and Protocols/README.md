
<div align="center">

# DAY 02

### Introduction to Express.js

**Learning how to build web servers, handle HTTP requests, and create basic API routes using Express.js.**

---

**NODE.JS | EXPRESS.JS | HTTP METHODS | REST API**

</div>

---

## About This Project

Day 2 focuses on understanding Express.js and how it simplifies backend development with Node.js.

In this practice project, I created an Express server, configured JSON middleware, handled GET and POST requests, and implemented basic route handling.

The main objective is to understand how clients communicate with a backend server through HTTP requests and responses.

## Concepts Covered

| Concept | Description |
|---|---|
| Express.js | Web framework for Node.js |
| express() | Creates an Express application |
| app.get() | Handles GET requests |
| app.post() | Handles POST requests |
| express.json() | Parses incoming JSON request bodies |
| req | Represents the incoming request |
| res | Handles the server response |
| app.listen() | Starts the server |
| HTTP Status Codes | Communicate the result of a request |
| Middleware | Functions that run during the request-response cycle |

## Features

- Express server setup.
- Home route (`GET /`).
- Fetch all posts (`GET /posts`).
- Create a new post (`POST /create`).
- JSON request body handling.
- Basic input validation.
- HTTP status codes.
- 404 route handling.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- HTTP
- REST API
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home route |
| GET | `/posts` | Get all posts |
| POST | `/create` | Create a new post |

## Getting Started

### 1. Install Dependencies

```bash
npm install express
```

### 2. Start the Server

```bash
node server.js
```

Server URL:

```text
http://localhost:5000
```

## Testing API Requests

### GET Request

```http
GET http://localhost:5000/posts
```

Returns all available posts in JSON format.

### POST Request

```http
POST http://localhost:5000/create
```

Request Body:

```json
{
  "userId": 1,
  "title": "Learning Express.js",
  "body": "Understanding POST requests."
}
```

Response:

```json
{
  "success": true,
  "message": "Post created successfully!",
  "data": {
    "id": 4,
    "userId": 1,
    "title": "Learning Express.js",
    "body": "Understanding POST requests."
  }
}
```

## Interview Questions & Answers

### 1. What is Express.js?

Express.js is a lightweight and flexible web framework for Node.js that makes it easier to build web servers and REST APIs.

### 2. Why do we use Express.js?

We use Express.js to simplify server creation, routing, middleware handling, and HTTP request-response management.

### 3. What is the difference between Node.js and Express.js?

Node.js is a JavaScript runtime environment, whereas Express.js is a web framework that runs on Node.js.

### 4. What is middleware in Express.js?

Middleware is a function that executes during the request-response cycle. It can access the request, response, and next function.

### 5. What is express.json()?

`express.json()` is built-in Express middleware that parses incoming JSON request bodies and makes the parsed data available through `req.body`.

### 6. What is the difference between GET and POST?

- GET is generally used to retrieve data from a server.
- POST is generally used to send data to a server or create a resource.

### 7. What are req and res in Express.js?

- `req` represents the incoming HTTP request.
- `res` represents the HTTP response that the server sends back to the client.

### 8. What is app.listen()?

`app.listen()` starts the Express server on a specified port and allows it to listen for incoming requests.

### 9. What is HTTP status code 404?

404 means that the requested resource or route was not found.

### 10. What is HTTP status code 201?

201 Created indicates that a new resource has been successfully created.

### 11. What is the difference between res.send() and res.json()?

- `res.send()` sends an HTTP response.
- `res.json()` sends a JSON response with the appropriate content type.

### 12. What is routing in Express.js?

Routing determines how an application responds to client requests for specific URLs and HTTP methods.

## Key Learnings

Through this practice, I learned:

- How to create an Express server.
- How to configure middleware.
- How to handle GET and POST requests.
- How to access incoming JSON data using `req.body`.
- How to send responses using `res`.
- How to validate incoming request data.
- How to use HTTP status codes.
- How to handle unknown routes.

---

<div align="center">

### Learn • Practice • Build

**Lal Chand Meghwal**

*Day 02 | Cohort 3.0 – Backend Development*

</div>
