import { React, useContext, useState } from 'react'
import NoteContext from '../context/notes/NoteContext'

const AddNote = () => {
  const [note, setnote] = useState({ title: "", description: "", tag: "Genral" })
  const context = useContext(NoteContext)
  const { addnote } = context
  const handleClick = (e) => {
    e.preventDefault();
    addnote(note.title, note.description, note.tag);
    setnote({
      title: "",
      description: "", 
      tag: "" 
    })

  }
  const onChange = (e) => {
    setnote({
      ...note,
      [e.target.name]: e.target.value
    })
  }
  return (
    <>
      <div className="container my-3">
        <h2>Add a Note</h2>
        <form className="container">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input type="text" className="form-control" id="title" name="title" value={note.title} aria-describedby="emailHelp" onChange={onChange} minLength={3} required/>
          </div>
          <div className="mb-3">
            <label htmlFor="desc" className="form-label">Description</label>
            <input type="text" className="form-control" id="desc" name="description" value={note.description} onChange={onChange} minLength={5} required />
          </div>
          <div className="mb-3">
            <label htmlFor="tag" className="form-label">Tag</label>
            <input type="text" className="form-control" id="tag" name="tag" value={note.tag} onChange={onChange} minLength={3} required />
          </div>
          <button disabled={note.title.length<3 || note.description.length<5} type="submit" className="btn btn-primary" onClick={handleClick}>Add note</button>
        </form>
      </div>

    </>
  )
}
export default AddNote
