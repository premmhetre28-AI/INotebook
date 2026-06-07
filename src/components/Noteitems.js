import {React,useContext} from 'react'
import NoteContext from '../context/notes/NoteContext'

function Noteitems(props) {
    const { note,updateNote } = props
    const context = useContext(NoteContext)
    const {deletenote} = context
    return (
        <div className='col-md-3'>
            <div className="card my-3" style={{ width: '18rem' }}>
                <div className="card-body">
                    <h5 className="card-title">{note.title}</h5>
                    <p className="card-text">{note.description}</p>
                    <p className="card-text"><small className="text-muted">{note.tag}</small></p>
                    <button className="btn btn-danger" style={{ cursor: "pointer" }} onClick={() => deletenote(note._id)}>Delete</button>
                    <button className="btn btn-primary mx-3" style={{ cursor: "pointer" }} onClick={() => updateNote(note)}>Update</button>
                </div>
            </div>
        </div>
    )
}

export default Noteitems
