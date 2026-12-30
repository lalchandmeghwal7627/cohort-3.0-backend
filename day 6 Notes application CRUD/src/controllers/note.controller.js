
import mongoose from "mongoose";
import NoteModel from "../models/note.model.js";

// GET ALL NOTES
export const getAllNotesController = async (req, res) => {
    try {
        const notes = await NoteModel.find();
        res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            notes,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// CREATE NOTE
export const createNoteController = async (req, res) => {
    try {
        const { title, description } = req.body;
        const note = await NoteModel.create({ title, description, });
        res.status(201).json({
            success: true,
            message: "Note created successfully!",
            note,
        });

    } catch (error) {
        const statusCode = error.name === "ValidationError" ? 400 : 500;
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};


// UPDATE NOTE
export const updateNoteController = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const updatedNote = await NoteModel.findByIdAndUpdate(id, { title, description }, { new: true, runValidators: true, });

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Note updated successfully!",
            note: updatedNote,
        });

    } catch (error) {
        const statusCode = error.name === "ValidationError" ? 400 : 500;
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};


// DELETE NOTE
export const deleteNoteController = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const deletedNote = await NoteModel.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully!",
            note: deletedNote,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// GET SINGLE NOTE
export const getSingleNoteController = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
            });
        }

        const note = await NoteModel.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Single note fetched successfully!",
            note,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
