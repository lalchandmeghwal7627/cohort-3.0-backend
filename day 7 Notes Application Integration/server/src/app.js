
import express from "express";
import noteRouter from "./routers/note.router.js";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.get("/", (req, res) => {
    res.send("Day 7 Notes Application Integration API is running");
});

app.use("/api/note", noteRouter);

export default app;
