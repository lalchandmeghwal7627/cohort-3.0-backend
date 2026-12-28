
<div align="center">

# DAY 03

### CRUD Operations in Express.js

**Understanding how to Create, Read, Update, and Delete data using REST API endpoints.**

---

**NODE.JS | EXPRESS.JS | REST API | CRUD OPERATIONS**

</div>

---

## About This Project

Day 3 focuses on implementing CRUD operations using Node.js and Express.js.

In this project, I created a basic User Management API that allows users to be created, fetched, updated, and deleted through HTTP requests.

The main objective is to understand how backend applications manage data and communicate with clients using REST API endpoints.

## What is CRUD?

CRUD stands for four fundamental operations used to manage data.

| Operation | HTTP Method | Purpose |
|---|---|---|
| Create | POST | Create a new user |
| Read | GET | Fetch user information |
| Update | PUT | Update existing user |
| Delete | DELETE | Delete a user |

## Concepts Covered

- Express.js application setup.
- REST API development.
- CRUD operations.
- HTTP request methods.
- Route parameters using `req.params`.
- Request body using `req.body`.
- JSON middleware.
- Array methods: `find()`, `findIndex()`, `filter()`, and `push()`.
- Input validation.
- Duplicate email checking.
- HTTP status codes.
- Error handling.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home route |
| GET | `/users` | Fetch all users |
| GET | `/users/:id` | Fetch a single user |
| POST | `/users` | Create a new user |
| PUT | `/users/:id` | Update an existing user |
| DELETE | `/users/:id` | Delete a user |

**Base URL:**

`http://localhost:5000`

## API Testing

### 1. Get All Users

**Method:** GET

`GET /users`

Fetches all available users.

### 2. Get Single User

**Method:** GET

`GET /users/1`

Fetches a user using their ID.

### 3. Create User

**Method:** POST

`POST /users`

Request Body:

```json
{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "age": 22
}
```

### 4. Update User

**Method:** PUT

`PUT /users/1`

Request Body:

```json
{
  "name": "Lal Chand Meghwal",
  "email": "lalchand@gmail.com",
  "age": 22
}
```

### 5. Delete User

**Method:** DELETE

`DELETE /users/1`

Deletes the user whose ID is 1.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK - Request successful |
| 201 | Created - New user created |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - User or route not found |
| 409 | Conflict - Email already exists |

## Interview Questions & Answers

### 1. What is CRUD?

CRUD stands for Create, Read, Update, and Delete. These are the four basic operations used to manage data in an application.

### 2. What is a REST API?

A REST API is an architectural style that allows clients and servers to communicate over HTTP using methods such as GET, POST, PUT, and DELETE.

### 3. What is the difference between PUT and PATCH?

PUT is generally used to replace an entire resource, whereas PATCH is used to update specific fields of an existing resource.

### 4. What is the difference between GET and POST?

GET is used to retrieve data from a server, whereas POST is used to send data to a server, commonly to create a new resource.

### 5. What is req.params in Express.js?

`req.params` is used to access route parameters from the URL.

Example:

`/users/10`

Here, `req.params.id` returns `"10"`.

### 6. What is req.body?

`req.body` contains data sent by the client in the request body. Middleware such as `express.json()` is needed to parse JSON request data.

### 7. What is the difference between find() and filter()?

- `find()` returns the first matching element.
- `filter()` returns an array containing all matching elements.

### 8. What is the difference between find() and findIndex()?

- `find()` returns the matching element.
- `findIndex()` returns the index of the matching element.

### 9. Why do we use the 201 status code?

HTTP 201 Created indicates that a new resource has been successfully created.

### 10. Why do we use the 404 status code?

HTTP 404 Not Found indicates that the requested resource or route does not exist.

### 11. Why do we use the 409 status code?

HTTP 409 Conflict indicates that a request conflicts with the current state of the resource, such as attempting to create a user with an existing email.

### 12. Why do we use let instead of const for the users array?

We use `let` here because the users variable is reassigned during the DELETE operation.

### 13. What is input validation?

Input validation checks whether the data received from a client is valid before processing or storing it.

### 14. What is the purpose of express.json()?

It is built-in Express middleware that parses incoming JSON request bodies and makes the data accessible through `req.body`.

### 15. What is the difference between res.send() and res.json()?

`res.send()` sends an HTTP response, whereas `res.json()` sends a JSON response with the appropriate content type.

## Important Learning

Through this project, I learned:

- How CRUD operations work in backend development.
- How to create REST API endpoints.
- How to handle GET, POST, PUT, and DELETE requests.
- How to access URL parameters and request body data.
- How to validate incoming user data.
- How to prevent duplicate email addresses.
- How to update and delete records using JavaScript array methods.
- How to send appropriate HTTP status codes.

## Important Note

This project currently stores users in an in-memory JavaScript array.

It is intended for learning and practice. User data will reset whenever the server restarts.

Database integration can be added in future projects.

---

<div align="center">

### Learn • Practice • Build

**Lal Chand Meghwal**

*Day 03 | Cohort 3.0 – Backend Development*

</div>
