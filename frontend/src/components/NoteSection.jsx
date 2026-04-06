function NoteSection({
  notes,
  loading,
  noteForm,
  setNoteForm,
  noteError,
  noteSuccess,
  noteSearch,
  setNoteSearch,
  onNoteSubmit,
  onNoteEdit,
  onNoteDelete,
  onNoteCancelEdit,
}) {
  const editing = Boolean(noteForm.id);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Notes</h2>
          <p>Keep quick notes in the same dashboard.</p>
        </div>
      </div>

      <form className="simple-form" onSubmit={onNoteSubmit}>
        <div className="form-grid">
          <div className="field">
            <label>Title</label>
            <input
              type="text"
              placeholder="Enter note title"
              value={noteForm.title}
              onChange={(event) => setNoteForm({ ...noteForm, title: event.target.value })}
            />
          </div>
          <div className="field field-full">
            <label>Content</label>
            <textarea
              rows="4"
              placeholder="Write your note"
              value={noteForm.content}
              onChange={(event) => setNoteForm({ ...noteForm, content: event.target.value })}
            />
          </div>
        </div>

        {noteError ? <p className="message error">{noteError}</p> : null}
        {noteSuccess ? <p className="message success">{noteSuccess}</p> : null}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editing ? "Update Note" : "Add Note"}
          </button>
          {editing ? (
            <button type="button" className="btn btn-secondary" onClick={onNoteCancelEdit}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="toolbar toolbar-single">
        <div className="field">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search notes"
            value={noteSearch}
            onChange={(event) => setNoteSearch(event.target.value)}
          />
        </div>
      </div>

      {loading ? <p className="empty-state">Loading notes...</p> : null}
      {!loading && notes.length === 0 ? (
        <p className="empty-state">No notes found. Add your first note above.</p>
      ) : null}

      <div className="card-list">
        {notes.map((note) => (
          <article key={note._id} className="item-card">
            <div className="item-top">
              <div>
                <h3>{note.title}</h3>
                <p className="meta-text">
                  Updated {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <p className="card-text">{note.content}</p>
            <div className="card-actions">
              <button type="button" className="btn btn-secondary" onClick={() => onNoteEdit(note)}>
                Edit
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onNoteDelete(note._id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NoteSection;
