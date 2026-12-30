
<div align="center">

# Day 5 - Connecting Project with MongoDB Cluster

### Cohort 3.0 | Backend Development

**Lal Chand Meghwal**

Learning how to connect an Express.js application with MongoDB Atlas using Mongoose.

</div>

---

## About This Day

On Day 5, I learned how to connect a backend project with a MongoDB Atlas cloud database.

I also practiced creating a Note using a POST API and storing it in MongoDB with the help of a Mongoose model.

## Topics Covered

- MongoDB Atlas
- MongoDB Cluster
- Connecting MongoDB with Node.js
- Mongoose
- Database connection using `mongoose.connect()`
- Environment variables using dotenv
- Creating a Mongoose Schema
- Creating a Mongoose Model
- Create Note API using POST method

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Nodemon
- dotenv

## Project Structure

```text
day-5-connecting-project-with-mongodb/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── note.model.js
│   └── app.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Database Connection

MongoDB Atlas is used as the cloud database.

Mongoose establishes the connection between the Node.js application and MongoDB using:

```javascript
mongoose.connect(process.env.MONGODB_URL);
```

The database connection is managed separately inside `src/config/db.js`.

## Note Model

Created a Mongoose schema with the following fields:

| Field | Type | Validation |
|---|---|---|
| title | String | Required |
| description | String | Minimum length: 10 |

## API Endpoint

### Create Note

**Method:** POST

**Endpoint:**

```text
/api/note
```

**Request Body:**

```json
{
  "title": "Learning MongoDB",
  "description": "Today I learned how to connect MongoDB Atlas with Node.js using Mongoose."
}
```

**Success Response:**

```json
{
  "success": true,
  "message": "Note created successfully!",
  "note": {
    "title": "Learning MongoDB",
    "description": "Today I learned how to connect MongoDB Atlas with Node.js using Mongoose."
  }
}
```

The returned note also includes MongoDB-generated fields such as `_id` and timestamps if configured.

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Configure environment variables**

Create a `.env` file and add your MongoDB Atlas connection string.

**3. Start development server**

```bash
npm run dev
```

**4. Open the project**

```text
http://localhost:3000
```

## What I Learned

- How to connect an Express.js backend with MongoDB Atlas.
- How to use Mongoose for database connectivity.
- How to create a Schema and Model.
- How to use environment variables securely.
- How to create and store a Note in MongoDB through a POST API.
- How to handle database connection and API errors.

## Day 5 Learning Outcome

Successfully connected the backend project with MongoDB Atlas and created a Note API using Express.js and Mongoose.

---

<div align="center">

**Day 5 Completed | Cohort 3.0 Backend Development**

Made with dedication by **Lal Chand Meghwal**

</div>
