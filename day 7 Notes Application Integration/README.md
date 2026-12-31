
<div align="center">

# NoteSpace — Notes Application

### Day 7 | Cohort 3.0 Backend Development

**Lal Chand Meghwal**

A full-stack Notes Application built by integrating a React frontend with an Express.js and MongoDB backend.

</div>

---

## About the Project

NoteSpace is a full-stack Notes Application developed as part of Day 7 of Cohort 3.0.

The project connects a React frontend to a REST API built with Node.js, Express.js and MongoDB Atlas.

Users can create, view, update, delete and search their notes through a clean and responsive interface.

## Project Features

- Create new notes.
- View all saved notes.
- Update existing notes.
- Delete notes.
- Search notes by title and description.
- Responsive user interface.
- API integration using Axios.
- MongoDB Atlas database storage.
- Error and loading state handling.

## Technologies Used

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- JavaScript

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API
- CORS
- dotenv

## Project Structure

```text
day-7-notes-application-integration/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── note.controller.js
│   │   ├── models/
│   │   │   └── note.model.js
│   │   ├── routers/
│   │   │   └── note.router.js
│   │   └── app.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── README.md
│
└── README.md
```

## Application Architecture

```text
        React Frontend
               |
               | Axios HTTP Request
               |
               v
        Express.js Server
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
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api/note
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/note` | Get all notes |
| POST | `/api/note` | Create a note |
| GET | `/api/note/:id` | Get a single note |
| PUT | `/api/note/:id` | Update a note |
| DELETE | `/api/note/:id` | Delete a note |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd day-7-notes-application-integration
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URL=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api/note
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Learning Outcomes

- Integrated a React frontend with a Node.js backend.
- Connected frontend requests to REST API endpoints using Axios.
- Used React state to manage form inputs and note data.
- Implemented create, read, update and delete operations from the UI.
- Used environment variables for API configuration.
- Applied Tailwind CSS to create a responsive interface.
- Managed API loading and error states.

---

<div align="center">

**Day 7 Completed**

Made with dedication by **Lal Chand Meghwal**

</div>
