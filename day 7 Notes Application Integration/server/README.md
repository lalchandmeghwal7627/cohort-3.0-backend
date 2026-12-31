
<div align="center">

# NoteSpace — Backend

### Node.js + Express.js + MongoDB Atlas

A REST API backend for managing notes using Mongoose.

</div>

---

## About

This is the backend of the NoteSpace Notes Application.

It is developed using Node.js and Express.js, with MongoDB Atlas as the database and Mongoose for database operations.

The backend provides REST API endpoints to create, retrieve, update and delete notes.

## Features

- MongoDB Atlas connection.
- Mongoose Schema and Model.
- REST API development.
- Complete Notes CRUD operations.
- Separate controllers and routes.
- Request body parsing.
- CORS configuration.
- Error handling.
- Environment variable configuration.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- CORS
- dotenv
- Nodemon

## Folder Structure

```text
server/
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
├── server.js
└── README.md
```

## Database Configuration

MongoDB Atlas is used as the cloud database.

Mongoose connects the backend with MongoDB:

```javascript
mongoose.connect(process.env.MONGODB_URL);
```

The database connection is managed separately inside:

```text
src/config/db.js
```

## Note Schema

| Field | Type | Validation |
|---|---|---|
| title | String | Required |
| description | String | Minimum length: 10 |

## API Endpoints

Base URL:

```text
http://localhost:5000/api/note
```

### 1. Create Note

**POST** `/api/note`

Request body:

```json
{
  "title": "Learning Backend",
  "description": "Today I learned how to integrate frontend and backend."
}
```

### 2. Get All Notes

**GET** `/api/note`

Returns all notes from MongoDB.

### 3. Get Single Note

**GET** `/api/note/:id`

Returns a specific note using its MongoDB ID.

### 4. Update Note

**PUT** `/api/note/:id`

Request body:

```json
{
  "title": "Updated Note",
  "description": "This is my updated note description."
}
```

### 5. Delete Note

**DELETE** `/api/note/:id`

Deletes a note using its MongoDB ID.

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

## Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGODB_URL=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Never upload `.env` to GitHub.

## Installation

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Start production server:

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

## Backend Request Flow

```text
Client Request
      |
      v
Express Application
      |
      v
Note Router
      |
      v
Note Controller
      |
      v
Mongoose Model
      |
      v
MongoDB Atlas
      |
      v
JSON Response
```

## What I Learned

- How to create REST API endpoints.
- How to organize routes and controllers.
- How to use Mongoose for database operations.
- How to connect a React frontend with an Express backend.
- How to configure CORS.
- How to handle API errors.
- How to manage environment variables.

---

# Interview Questions and Answers

### Q1. What is frontend and backend integration?

Frontend and backend integration means connecting the user interface with the server so that the frontend can send requests and receive data from the backend.

### Q2. What is Axios?

Axios is a JavaScript HTTP client library used to send HTTP requests from the frontend to a backend API.

### Q3. What is the difference between Axios and Fetch?

Both are used to make HTTP requests.

Axios automatically parses JSON responses and provides convenient request and response handling. Fetch is a built-in browser API and requires calling methods such as `response.json()` to parse JSON.

### Q4. What is CORS?

CORS stands for Cross-Origin Resource Sharing. It is a browser security mechanism that controls whether a frontend from one origin can access resources on another origin.

### Q5. Why do we use `express.json()`?

`express.json()` is middleware that parses incoming JSON request bodies and makes the parsed data available through `req.body`.

### Q6. What is `useState` in React?

`useState` is a React Hook used to create and update state inside a functional component.

### Q7. What is `useEffect` in React?

`useEffect` is a React Hook used to handle side effects such as fetching API data, subscriptions and synchronization with external systems.

### Q8. Why do we use `useEffect` to fetch notes?

We use `useEffect` to fetch notes when the component first renders, so that saved notes can be displayed in the UI.

### Q9. What is the purpose of `useMemo`?

`useMemo` caches the result of a calculation between renders until its dependencies change. In this project, it helps calculate filtered notes based on the search input.

### Q10. What is the purpose of `async` and `await`?

`async` and `await` are JavaScript features used to write asynchronous code in a readable way. They are useful when working with API requests and database operations.

### Q11. What is the purpose of environment variables?

Environment variables store configuration values such as database connection strings, ports and API URLs outside the source code.

### Q12. Why do we use CORS in this project?

The React frontend and Express backend run on different local ports, so CORS allows the browser to accept API requests from the configured frontend origin.

### Q13. What is the difference between `req.params` and `req.body`?

`req.params` contains route parameters such as a note ID in `/api/note/:id`.

`req.body` contains data sent by the client in the request body, such as a note title and description.

### Q14. What is the purpose of a controller?

A controller contains the logic that handles an API request, communicates with the model and sends a response to the client.

### Q15. Why do we separate routes, controllers and models?

Separating routes, controllers and models keeps the project organized, makes code easier to maintain and helps reuse application logic.

---

<div align="center">

**Backend — NoteSpace**

Made with dedication by **Lal Chand Meghwal**

</div>
