import { React, useState } from 'react'
import NoteContext from './NoteContext';

const NoteState = (props) => {
    const host = "http://localhost:3001"
    const inotes = []
    const [notes, setNotes] = useState(inotes)
    // get notes
    const getnote = async (title, description, tag) => {
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem("token")
            }
        })
        let json = await response.json()
        if (response.ok) {
            setNotes(json);
        } else {
            setNotes([]);
        }
    }
    // Add a note
    const addnote = async (title, description, tag) => {
        const response = await fetch(`${host}/api/notes/addnote`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem("token")
            },
            body: JSON.stringify({
                title, description, tag
            })
        })
        let note = await response.json()
        setNotes(notes.concat(note))
    }
    // Delete a note
    const deletenote = async (id) => {
        const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem("token")
            },
        })
        const json = await response.json()
        const newnotes = notes.filter((note) => { return note._id !== id })
        setNotes(newnotes)
    }
    // Update a note
    const editnote = async (id, title, description, tag) => {

        const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'auth-token': localStorage.getItem("token")
            },
            body: JSON.stringify({
                title, description, tag
            })
        })
        let data = await response.json()
        let newNotes = JSON.parse(JSON.stringify(notes))
        for (let index = 0; index < newNotes.length; index++) {
            const element = newNotes[index];
            if (element._id === id) {
                newNotes[index].title = data.title
                newNotes[index].description = data.description
                newNotes[index].tag = data.tag
                break
            }

        }
        setNotes(newNotes)
    }


    return (
        <NoteContext.Provider value={{ notes, getnote, addnote, deletenote, editnote }}>
            {props.children}
        </NoteContext.Provider>
    )
}
export default NoteState;