// src/components/NotesList.jsx
import React from 'react';

function NotesList({ notes, onDelete, onEdit, onArchive }) {
  return (
    <div>
      <h2>Notes</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <div>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <button onClick={() => onEdit(note)}>Edit</button>
              <button onClick={() => onDelete(note.id)}>Delete</button>
              <button onClick={() => onArchive(note.id)}>
                {note.archived ? 'Unarchive' : 'Archive'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesList;
