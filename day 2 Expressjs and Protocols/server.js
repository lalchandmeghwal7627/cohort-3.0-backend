
import express from "express";

const app = express();
const PORT = 5000;

// Middleware to parse incoming JSON data
app.use(express.json());

// Sample posts data
const posts = [
    {
        userId: 1,
        id: 1,
        title: "Introduction to Node.js",
        body: "Learning the fundamentals of Node.js."
    },
    {
        userId: 2,
        id: 2,
        title: "Introduction to Express.js",
        body: "Building servers and APIs using Express.js."
    },
    {
        userId: 3,
        id: 3,
        title: "Understanding REST APIs",
        body: "Learning how HTTP methods work."
    }
];

// Home route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to Express.js Server!");
});

// Get all posts
app.get("/posts", (req, res) => {
    res.status(200).json({
        success: true,
        totalPosts: posts.length,
        data: posts
    });
});

// Create a new post
app.post("/create", (req, res) => {
    const { userId, title, body } = req.body;

    // Validate incoming data
    if (!userId || !title || !body) {
        return res.status(400).json({
            success: false,
            message: "Please provide userId, title and body."
        });
    }

    const newPost = {
        id: posts.length + 1,
        userId,
        title,
        body
    };

    posts.push(newPost);

    return res.status(201).json({
        success: true,
        message: "Post created successfully!",
        data: newPost
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
