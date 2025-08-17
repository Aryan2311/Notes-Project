import express from 'express';
import Note from './model.js';
import mongoose from 'mongoose';
import axios from 'axios';
const router = express.Router();

router.post('/', async (req, res) => {
    try{
    const { title, content, notebookId} = req.body;

    let validatedNotebookId = null;
    if(!notebookId){
        console.log('No notebookId provided, setting to null');
    }
    else if(!mongoose.Types.ObjectId.isValid(notebookId)){
        return res.status(400).json({ error: 'Invalid notebookId format' });
    }
    else{
        try{
            await axios.get(`${process.env.NOTEBOOKS_API}${notebookId}`)
            validatedNotebookId = notebookId;
        }
        catch(err){
            return res.status(400).json({ error: err.message });
        }
    }

    if (!title || !content) {
        return res.status(400).json({ error: 'Title and Content are required' });
    }
    const newNote = new Note({title, content, validatedNotebookId});
    await newNote.save();
    res.status(201).json(newNote);
    }
    catch(err){
        return res.status(500).json({ error: err.message });
    }
});
router.get('/', async (req, res) => {
    try {
        const Notes = await Note.find();
        res.status(200).json(Notes);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const newNote = await Note.findById(id);
        if (!newNote) {
            return res.status(404).json({ error: 'Note not found' });
        }
        res.status(200).json(newNote);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const { title, content } = req.body;
        const newNote = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
        if (!newNote) {
            return res.status(404).json({ error: 'Note not found' });
        }
        res.status(200).json(newNote);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const newNote = await Note.findByIdAndDelete(id);
        if (!newNote) {
            return res.status(404).json({ error: 'Note not found' });
        }
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
export default router;
