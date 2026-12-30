
<div align="center">

# Day 6 - Notes Application CRUD

### Cohort 3.0 | Backend Development

**Lal Chand Meghwal**

A Notes REST API built using Node.js, Express.js, MongoDB Atlas and Mongoose.

</div>

---

## About This Project

Day 6 focuses on implementing CRUD operations in a Notes Application using MongoDB and Mongoose.

In this project, I learned how to create, read, update and delete notes through REST API endpoints.

The project follows a structured backend architecture with separate models, controllers, routers and database configuration.

## Topics Covered

- REST API
- CRUD Operations
- HTTP Methods
- HTTP Status Codes
- MongoDB Atlas
- Mongoose
- Schema and Model
- Express Router
- Controllers
- Route Parameters
- Error Handling
- API Testing with Postman

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Nodemon
- dotenv
- Postman

## Project Structure

```text
day-6-notes-application-crud/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── note.controller.js
│   ├── models/
│   │   └── note.model.js
│   ├── routers/
│   │   └── note.router.js
│   └── app.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Understanding CRUD Operations

CRUD stands for:

| Operation | Meaning | HTTP Method |
|---|---|---|
| Create | Create a new note | POST |
| Read | Retrieve notes | GET |
| Update | Update an existing note | PUT |
| Delete | Delete a note | DELETE |

## API Endpoints

Base URL:

```text
http://localhost:5000/api/note
```

### 1. Create Note

**Method:** POST

**Endpoint:**

```text
/api/note
```

**Request Body:**

```json
{
  "title": "Learning MongoDB",
  "description": "Today I learned CRUD operations using Mongoose."
}
```

**Success Status:** 201 Created

### 2. Get All Notes

**Method:** GET

**Endpoint:**

```text
/api/note
```

**Success Status:** 200 OK

Returns all notes stored in MongoDB.

### 3. Get Single Note

**Method:** GET

**Endpoint:**

```text
/api/note/:id
```

Example:

```text
/api/note/65f123456789abcdef123456
```

**Success Status:** 200 OK

Returns a specific note using its MongoDB ID.

### 4. Update Note

**Method:** PUT

**Endpoint:**

```text
/api/note/:id
```

**Request Body:**

```json
{
  "title": "Updated MongoDB Notes",
  "description": "I am learning how to update notes using Mongoose."
}
```

**Success Status:** 200 OK

Updates an existing note using its MongoDB ID.

### 5. Delete Note

**Method:** DELETE

**Endpoint:**

```text
/api/note/:id
```

**Success Status:** 200 OK

Deletes a specific note using its MongoDB ID.

## HTTP Status Codes Used

| Status Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful GET, PUT and DELETE |
| 201 | Created | Note created successfully |
| 400 | Bad Request | Invalid ID or validation error |
| 404 | Not Found | Note does not exist |
| 500 | Internal Server Error | Unexpected server error |

## REST API Concepts

### What is REST API?

REST stands for Representational State Transfer.

It is an architectural style for designing networked applications. REST APIs use standard HTTP methods and status codes to communicate between client and server.

### HTTP Methods

- GET: Retrieves resources.
- POST: Creates a new resource.
- PUT: Replaces or updates a resource.
- PATCH: Partially updates a resource.
- DELETE: Deletes a resource.

### Idempotence

An idempotent method produces the same result on the server whether the same request is sent once or multiple times.

- GET: Idempotent
- PUT: Idempotent
- DELETE: Idempotent
- POST: Not idempotent
- PATCH: Not guaranteed to be idempotent

### Safe Methods

A safe method does not modify server data.

- GET
- HEAD
- OPTIONS

## How to Run the Project

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate into the project**

```bash
cd day-6-notes-application-crud
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file and add your MongoDB Atlas connection string.

**5. Start the development server**

```bash
npm run dev
```

Server URL:

```text
http://localhost:5000
```

## Testing with Postman

Test all five API endpoints using Postman:

1. Create a note using POST.
2. Retrieve all notes using GET.
3. Retrieve a single note using its ID.
4. Update a note using PUT.
5. Delete a note using DELETE.

## What I Learned

- How REST APIs work.
- How to implement complete CRUD operations.
- How to create separate controller functions.
- How to manage API routes using Express Router.
- How to retrieve data using Mongoose `find()` and `findById()`.
- How to create data using `create()`.
- How to update data using `findByIdAndUpdate()`.
- How to delete data using `findByIdAndDelete()`.
- How to handle invalid IDs and missing records.
- How to use appropriate HTTP status codes.

---

# Interview Questions and Answers

### Q1. What is a REST API?

REST (Representational State Transfer) is an architectural style for designing networked applications. It uses stateless client-server communication with standard HTTP methods and status codes.

### Q2. What are the common HTTP methods used in REST APIs?

- GET: Retrieves data.
- POST: Creates new data.
- PUT: Updates or replaces existing data.
- PATCH: Partially updates data.
- DELETE: Deletes data.

### Q3. What is the difference between PUT and PATCH?

PUT is used to replace a resource with new data, whereas PATCH is used to update only selected fields of a resource.

### Q4. What are HTTP status codes?

HTTP status codes are three-digit numbers sent by the server to indicate the result of a client's request.

### Q5. Explain some common HTTP status codes.

- 200 OK: Request successful.
- 201 Created: Resource created successfully.
- 400 Bad Request: Invalid request.
- 401 Unauthorized: Authentication is required.
- 403 Forbidden: Access is not permitted.
- 404 Not Found: Requested resource does not exist.
- 500 Internal Server Error: Unexpected server error.

### Q6. What is idempotence?

Idempotence means that sending the same request multiple times produces the same final server state as sending it once.

GET, PUT and DELETE are idempotent methods. POST is not idempotent.

### Q7. What are safe HTTP methods?

Safe HTTP methods do not modify server data. GET, HEAD and OPTIONS are safe methods.

### Q8. Should an API return an error status code when an operation fails?

Yes. An API should return an appropriate error status code and a descriptive message.

For example:

- 400 for invalid request data.
- 404 when a resource is not found.
- 500 for unexpected server errors.

### Q9. What are RESTful API design best practices?

- Use nouns for resource names.
- Use plural names for collections.
- Use HTTP methods correctly.
- Return appropriate status codes.
- Keep API responses consistent.
- Design stateless APIs.
- Use API versioning when appropriate.

### Q10. How do you handle errors in REST APIs?

We handle errors using try-catch blocks, appropriate HTTP status codes and descriptive JSON responses. We also log errors on the server to help with debugging.

---

<div align="center">

**Day 6 Completed | Cohort 3.0 Backend Development**

Made with dedication by **Lal Chand Meghwal**

</div>
