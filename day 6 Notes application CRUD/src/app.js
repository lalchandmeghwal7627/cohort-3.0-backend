import express from 'express';
import noteRouter from './routers/note.router.js';

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Day 6 Note crud operation")
});


app.use("/api/note", noteRouter)






export default app;
