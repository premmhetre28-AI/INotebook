const express = require('express')
const router = express.Router()
const fetchuser = require('../middleware/fetchuser');
const Note = require('../models/Notes');
const { body, validationResult } = require('express-validator');


// ROUTE 1 : Get all the notes using: GET "/api/notes/fetchallnotes". Login required
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    const notes = await Note.find({ user: req.user.id })
    res.json(notes)
})

// ROUTE 2 : Add all the notes using: POST "/api/notes/addnote". Login required
router.post('/addnote', fetchuser, [
    body('title', 'Enter a valid title').isLength({ min: 3 }),
    body('description', 'Enter a valid description').isLength({ min: 5 }),
],
    async (req, res) => {
        try {
            const { title, description, tag } = req.body
            const errors = validationResult(req);

            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            const notes = await Note.create({
                title,
                description,
                tag,
                user: req.user.id
            })
            res.json(notes)
        }
        catch (error) {
            console.error("Add Note Error:", error);
            res.status(500).send(error.message);
        }

    })

// ROUTE 3 : Update an existing note using: PUT "/api/notes/updatenote". Login required
router.put('/updatenote/:id', fetchuser,
    [
        body('title', 'Enter a valid title').isLength({ min: 3 }),
        body('description', 'Enter a valid description').isLength({ min: 5 }),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { title, description, tag } = req.body
        // create new note
        const newNote = {}
        if (title) { newNote.title = title }
        if (description) { newNote.description = description }
        if (tag) { newNote.tag = tag }
        // find the note to be update and update it 
        const notecheck = await Note.findById(req.params.id)
        if (!notecheck) {
            return res.status(404).send("not found")
        }
        if (notecheck.user.toString() !== req.user.id) {
            return res.status(404).send('not allowed')
        }
        const note = await Note.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true })
        res.json(note)
    })
// ROUTE 4 :Delete an existing note using: DELETE "/api/notes/deletenote/:id". Login required
router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    // find the note to be deleted
    const notecheck = await Note.findById(req.params.id)
    if (!notecheck) {
        return res.status(404).send("not found")
    }
    if (notecheck.user.toString() !== req.user.id) {
        return res.status(404).send('not allowed')
    }
    const note = await Note.findByIdAndDelete(req.params.id)
    res.json({ message: "Note deleted successfully" })
})
module.exports = router