
<div align="center">

# NoteSpace — Frontend

### React + Vite + Tailwind CSS

A responsive Notes Application frontend integrated with a REST API.

</div>

---

## About

This is the frontend of the NoteSpace application, developed using React.js and Tailwind CSS.

It communicates with the Express.js backend using Axios to manage notes stored in MongoDB Atlas.

## Features

- Create notes.
- View all notes.
- Update notes.
- Delete notes.
- Search notes.
- Responsive dashboard layout.
- Form validation.
- Loading and error messages.
- Confirmation before deleting a note.

## Technologies

- React.js
- Vite
- Tailwind CSS 4
- Axios
- JavaScript

## Folder Structure

```text
client/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## API Configuration

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/note
```

The frontend uses Axios to communicate with the backend.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the production application:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Frontend URL:

```text
http://localhost:5173
```

## API Integration

| Action | Axios Method |
|---|---|
| Get all notes | `axios.get()` |
| Create note | `axios.post()` |
| Update note | `axios.put()` |
| Delete note | `axios.delete()` |

## Learning Outcomes

- Creating React components.
- Managing state with `useState`.
- Fetching API data with `useEffect`.
- Searching data with `useMemo`.
- Handling form submissions.
- Connecting React with Express using Axios.
- Styling responsive layouts using Tailwind CSS.

---

<div align="center">

**Frontend — NoteSpace**

Made by **Lal Chand Meghwal**

</div>
