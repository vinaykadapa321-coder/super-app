import { useState, useEffect } from 'react'

const NotesWidget = () => {
  const [notes, setNotes] = useState(
    localStorage.getItem('notes') || ''
  )

  useEffect(() => {
    localStorage.setItem('notes', notes)
  }, [notes])

  return (
    <div>
      <h2>Notes</h2>

      <textarea
        rows="5"
        cols="40"
        value={notes}
        onChange={e => setNotes(e.target.value)}
      />
    </div>
  )
}

export default NotesWidget