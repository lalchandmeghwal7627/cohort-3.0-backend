
import express from "express";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Initial users data
let users = [
    {
        id: 1,
        name: "Lal Chand",
        email: "lalchand@gmail.com",
        age: 21,
    },
];

// Home route
app.get("/", (req, res) => {
    res.status(200).send("CRUD Operations API");
});

// GET - Fetch all users
app.get("/users", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        totalUsers: users.length,
        users,
    });
});

// GET - Fetch single user
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        user,
    });
});

// POST - Create new user
app.post("/users", (req, res) => {
    const { name, email, age } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        age === undefined ||
        age === null ||
        age === ""
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, email and age are required",
        });
    }

    const userAge = Number(age);

    if (!Number.isInteger(userAge) || userAge <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer",
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailExists = users.find(
        user => user.email === normalizedEmail
    );

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already exists",
        });
    }

    const newUser = {
        id: users.length
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name: name.trim(),
        email: normalizedEmail,
        age: userAge,
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser,
    });
});

// PUT - Update existing user
app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email, age } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        age === undefined ||
        age === null ||
        age === ""
    ) {
        return res.status(400).json({
            success: false,
            message: "Name, email and age are required",
        });
    }

    const userAge = Number(age);

    if (!Number.isInteger(userAge) || userAge <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer",
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailExists = users.find(
        user => user.email === normalizedEmail && user.id !== id
    );

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already exists",
        });
    }

    users[userIndex] = {
        id,
        name: name.trim(),
        email: normalizedEmail,
        age: userAge,
    };

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        user: users[userIndex],
    });
});

// DELETE - Delete user
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID",
        });
    }

    const userExists = users.find(user => user.id === id);

    if (!userExists) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    users = users.filter(user => user.id !== id);

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
