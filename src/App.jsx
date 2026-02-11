import React, { useState } from 'react'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=60'

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="h-52 w-44 rounded-xl shadow-lg overflow-hidden relative transform hover:scale-105 transition-all">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${PLACEHOLDER_IMG})` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 p-4 h-full flex flex-col justify-between text-white">
        <div>
          <h3 className="font-bold text-lg leading-tight truncate">{note.title || 'Untitled'}</h3>
          <p className="text-sm mt-1 line-clamp-3">{note.description}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onDelete}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-xs transition"
            aria-label="Delete note"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

const App = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tasks, setTasks] = useState([])

  const addNote = (e) => {
    e.preventDefault()
    if (!title.trim() && !description.trim()) return
    const newNote = { id: Date.now(), title: title.trim(), description: description.trim() }
    setTasks((prev) => [newNote, ...prev])
    setTitle('')
    setDescription('')
  }

  const deleteNote = (id) => setTasks((prev) => prev.filter((t) => t.id !== id))

  return (
    <div className="min-h-screen w-screen bg-slate-900 text-slate-100 flex flex-col lg:flex-row">
      <form
        onSubmit={addNote}
        className="lg:w-1/2 p-8 bg-white/5 backdrop-blur-md rounded-b-lg lg:rounded-l-lg lg:rounded-r-none shadow-xl flex flex-col gap-4"
      >
        <h2 className="text-2xl font-semibold">Create Note</h2>

        <input
          type="text"
          placeholder="Enter notes heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <textarea
          placeholder="Enter notes description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-3 bg-white/5 border border-white/10 rounded resize-none h-40 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button className="mt-2 bg-linear-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded text-white font-medium hover:from-indigo-600 hover:to-purple-600 transition">
          Add Note
        </button>
      </form>

      <main className="lg:w-1/2 p-8">
        <h1 className="text-2xl font-bold mb-4">Recent Notes</h1>
        <div className="flex flex-wrap gap-5">
          {tasks.length === 0 ? (
            <div className="text-slate-400">No notes yet — add one on the left.</div>
          ) : (
            tasks.map((t) => (
              <NoteCard key={t.id} note={t} onDelete={() => deleteNote(t.id)} />
            ))
          )}
        </div>
      </main>
    </div>
  )
}

export default App
