import { useState, useEffect } from "react";
import CategorySelector from "./CategorySelector";  // Asegúrate de que esté importado

function NoteForm({ initial = {}, onSaved }) {
  const [title, setTitle] = useState(initial.title || "");
  const [content, setContent] = useState(initial.content || "");
  const [categoryIds, setCategoryIds] = useState(initial.Categories ? initial.Categories.map(c => c.id) : []);
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(initial.id);  // Si existe 'id', significa que estamos editando

  useEffect(() => {
    setTitle(initial.title || "");
    setContent(initial.content || "");
    setCategoryIds(initial.Categories ? initial.Categories.map(c => c.id) : []);
  }, [initial]);  // Asegurarse de que se actualice cuando 'initial' cambie

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("El título es obligatorio");

    setLoading(true);
    try {
      const payload = {
        title,
        content,
        categoryIds: categoryIds.map(c => (typeof c === "number" ? c : Number(c)))  // Asegurarse de que sean números
      };

      if (isEdit) {
        await api.put(`/notes/${initial.id}`, payload); // Actualizar nota existente
      } else {
        await api.post("/notes", payload); // Crear nueva nota
      }

      onSaved && onSaved();  // Llamamos a la función onSaved que resetea el estado
      if (!isEdit) { 
        setTitle(""); 
        setContent(""); 
        setCategoryIds([]);  // Limpiar los campos si estamos creando una nueva nota
      }
    } catch (err) {
      console.error(err);
      alert("Error guardando la nota");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="card" style={{marginBottom:16}}>
      <h2 style={{marginBottom:12}}>{isEdit ? "Editar nota" : "Crear nota"}</h2>
      <div style={{marginBottom:10}}>
        <input 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="Título" 
          required
        />
      </div>
      <div style={{marginBottom:10}}>
        <textarea 
          value={content} 
          onChange={e => setContent(e.target.value)} 
          placeholder="Contenido" 
          rows={4} 
        />
      </div>
      
      {/* Aquí agregamos el selector de categorías */}
      <CategorySelector 
        selected={categoryIds} 
        onChange={setCategoryIds} 
      />
      
      <div style={{display:'flex', gap:12, justifyContent:'flex-end'}}>
        <button 
          type="button" 
          className="btn secondary" 
          onClick={() => { 
            setTitle(''); 
            setContent(''); 
            setCategoryIds([]); 
          }} 
          disabled={loading}
        >
          Limpiar
        </button>
        <button 
          type="submit" 
          className="btn" 
          disabled={loading}
        >
          {loading ? "Guardando..." : (isEdit ? "Actualizar" : "Crear")}
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
