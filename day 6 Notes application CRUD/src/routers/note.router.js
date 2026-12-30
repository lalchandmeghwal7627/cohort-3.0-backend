import { Router } from "express";
import { createNoteController, deleteNoteController, getAllNotesController, getSingleNoteController, updateNoteController } from "../controllers/note.controller.js";

const router = Router();

// get all note
router.get("/", getAllNotesController)

// create note 
router.post("/", createNoteController);

// update note
router.put('/:id', updateNoteController);

// delete note
router.delete("/:id", deleteNoteController)

// find one note
router.get("/:id", getSingleNoteController)


export default router;



