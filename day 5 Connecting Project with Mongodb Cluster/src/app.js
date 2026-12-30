import express from "express";
import NoteModel from "./models/note.model.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Day 5 MongoDB Project is running!");
});

// Create Note API
app.post("/api/note", async (req, res) => {
    try {
        const { title, description } = req.body;

        const note = await NoteModel.create({
            title,
            description,
        });

        res.status(201).send({
            success: true,
            message: "Note created successfully!",
            note,
        });

    } catch (err) {
        res.status(400).send({
            success: false,
            message: err.message,
        });
    }
});

export default app;
