import { useEffect, useState } from "react";
import {
  getNotes,
  getArchivedNotes,
  getCategories,
  createNote,
  removeNote,
  toggleArchive,
  updateNote,
} from "./services/api";

function App() {
  const [notes, setNotes] = useState([]); // activas
  const [archivedNotes, setArchivedNotes] = useState([]); // archivadas
  const [showArchived, setShowArchived] = useState(false);

  const [categories, setCategories] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // ✅ filtro
  const [filterCategory, setFilterCategory] = useState(""); // "" | "no-category" | "1" | "2" ...

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Carga activas (puede traer todas; igual filtramos en frontend)
  const loadNotes = async () => {
    const data = await getNotes(filterCategory);
    setNotes(data);
  };

  const loadArchived = async () => {
    const data = await getArchivedNotes();
    setArchivedNotes(data);
  };

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const loadAll = async () => {
    await Promise.all([loadNotes(), loadArchived(), loadCategories()]);
  };

  useEffect(() => {
    loadNotes();
    loadArchived();
    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCategory]);

  const resetForm = () => {
    setEditingNote(null);
    setTitle("");
    setContent("");
    setSelectedCategories([]);
  };

  const createNoteHandler = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Título y contenido son obligatorios.");
      return;
    }

    try {
      if (editingNote) {
        await updateNote(editingNote.id, {
          title,
          content,
          categoryIds: selectedCategories,
        });
      } else {
        await createNote({
          title,
          content,
          categoryIds: selectedCategories,
        });
      }

      resetForm();
      await loadAll();
    } catch (err) {
      console.error("Error guardando la nota", err);
      alert("Hubo un error al guardar la nota.");
    }
  };

  const removeNoteHandler = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta nota?")) return;

    try {
      await removeNote(id);
      await loadAll();
    } catch (err) {
      console.error("Error eliminando la nota", err);
      alert("Error al eliminar la nota");
    }
  };

  const toggleArchiveHandler = async (id) => {
    try {
      await toggleArchive(id);
      resetForm();
      await loadAll();
    } catch (err) {
      console.error("Error archivando/desarchivando la nota", err);
      alert("Error al archivar/desarchivar la nota");
    }
  };

  const startEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title || "");
    setContent(note.content || "");
    setSelectedCategories(note.Categories ? note.Categories.map((c) => c.id) : []);
  };

  // ✅ FILTRADO FINAL (lo que se muestra en "Activas")
  const filteredActiveNotes = notes.filter((n) => {
    if (!filterCategory) return true; // Todas

    if (filterCategory === "no-category") {
      return !n.Categories || n.Categories.length === 0;
    }

    const catId = Number(filterCategory);
    return (n.Categories || []).some((c) => c.id === catId);
  });

  const NoteCard = ({ note }) => (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "10px",
        borderRadius: "8px",
        opacity: note.archived ? 0.75 : 1,
      }}
    >
      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <div style={{ marginTop: 10 }}>
        {note.Categories && note.Categories.length > 0 ? (
          note.Categories.map((c) => (
            <span
              key={c.id}
              style={{
                display: "inline-block",
                padding: "4px 10px",
                border: "1px solid #aaa",
                borderRadius: 20,
                fontSize: 12,
                marginRight: 6,
                marginBottom: 6,
              }}
            >
              #{c.name}
            </span>
          ))
        ) : (
          <small style={{ color: "#666" }}>Sin categorías</small>
        )}
      </div>

      <small>Creada el {new Date(note.createdAt).toLocaleString()}</small>

      <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
        <button type="button" className="btn secondary" onClick={() => startEdit(note)}>
          Editar
        </button>

        <button type="button" className="btn secondary" onClick={() => removeNoteHandler(note.id)}>
          Eliminar
        </button>

        <button type="button" className="btn" onClick={() => toggleArchiveHandler(note.id)}>
          {note.archived ? "Desarchivar" : "Archivar"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="app">
      <h1>Notas</h1>

      {/* CONTADORES */}
      <div style={{ marginBottom: 12 }}>
        <strong>Activas:</strong> {filteredActiveNotes.length} &nbsp; | &nbsp;
        <strong>Archivadas:</strong> {archivedNotes.length}
      </div>

      {/* FILTRO */}
      <h3>Filtrar activas por categoría</h3>
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          marginBottom: 15,
          fontSize: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          backgroundColor: "#f9f9f9",
          color: "#333",
          outline: "none",
          cursor: "pointer",
        }}
      >
        <option value="">Todas</option>
        <option value="no-category">Sin categoría</option>
        {categories.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.name}
          </option>
        ))}
      </select>

      {/* BOTÓN VER/OCULTAR ARCHIVADAS */}
      <button
        type="button"
        onClick={() => setShowArchived((s) => !s)}
        style={{
          padding: "8px 14px",
          backgroundColor: "#222",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "14px",
          borderRadius: 6,
          marginBottom: 15,
        }}
      >
        {showArchived ? "Ocultar archivadas" : `Ver archivadas (${archivedNotes.length})`}
      </button>

      {/* Selector de categorías para la nota */}
      <h3>Selecciona categorías para la nota</h3>
      <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, marginBottom: 15 }}>
        {categories.length === 0 ? (
          <div>No hay categorías</div>
        ) : (
          categories.map((c) => (
            <label key={c.id} style={{ display: "block", marginBottom: 6 }}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(c.id)}
                onChange={() => {
                  setSelectedCategories((prev) =>
                    prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id]
                  );
                }}
              />{" "}
              {c.name}
            </label>
          ))
        )}
      </div>

      {/* Formulario */}
      <form onSubmit={createNoteHandler} style={{ marginBottom: 20 }}>
        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: 8, padding: "10px", fontSize: "16px" }}
        />
        <textarea
          placeholder="Contenido"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ width: "100%", marginBottom: 8, padding: "10px", fontSize: "16px", minHeight: 100 }}
        />

        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {editingNote ? "Actualizar nota" : "Crear nota"}
          </button>

          {editingNote && (
            <button
              type="button"
              onClick={resetForm}
              style={{
                padding: "10px 20px",
                backgroundColor: "#999",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      {/* LISTA ACTIVAS */}
      <h2>Activas</h2>
      <div style={{ marginTop: 10 }}>
        {filteredActiveNotes.length === 0 ? (
          <div style={{ color: "#666" }}>No hay notas para este filtro</div>
        ) : (
          filteredActiveNotes.map((note) => <NoteCard key={note.id} note={note} />)
        )}
      </div>

      {/* LISTA ARCHIVADAS */}
      {showArchived && (
        <>
          <h2 style={{ marginTop: 20 }}>Archivadas</h2>
          <div style={{ marginTop: 10 }}>
            {archivedNotes.length === 0 ? (
              <div>No hay notas archivadas</div>
            ) : (
              archivedNotes.map((note) => <NoteCard key={note.id} note={note} />)
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
