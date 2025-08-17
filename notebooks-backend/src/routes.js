import express from 'express';
import Notebook from './model.js';
const router = express.Router();

router.post('/', async (req, res) => {
    try{
    const { title, description} = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newNotebook = new Notebook({title, description});
    await newNotebook.save();
    res.status(201).json(newNotebook);
    }
    catch(err){
        return res.status(500).json({ error: err.message });
    }
});
router.get('/', async (req, res) => {
    try {
        const notebooks = await Notebook.find();
        res.status(200).json(notebooks);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const newnotebook = await Notebook.findById(id);
        if (!newnotebook) {
            return res.status(404).json({ error: 'Notebook not found' });
        }
        res.status(200).json(newnotebook);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const { title, description } = req.body;
        const newnotebook = await Notebook.findByIdAndUpdate(id, { title, description }, { new: true });
        if (!newnotebook) {
            return res.status(404).json({ error: 'Notebook not found' });
        }
        res.status(200).json(newnotebook);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const newnotebook = await Notebook.findByIdAndDelete(id);
        if (!newnotebook) {
            return res.status(404).json({ error: 'Notebook not found' });
        }
        res.status(200).json({ message: 'Notebook deleted successfully' });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});
export default router;
