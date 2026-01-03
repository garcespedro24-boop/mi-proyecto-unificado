import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

/* ===================== GESTIÓN DE NOTAS ===================== */

export const getNotes = async (categoryId = "") => {
  const qs = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : "";
  const res = await api.get(`/notes${qs}`);
  return res.data;
};

export const getArchivedNotes = async () => {
  const res = await api.get("/notes/archived");
  return res.data;
};

export const createNote = async ({ title, content, categoryIds }) => {
  const res = await api.post("/notes", {
    title,
    content,
    categoryIds,
  });
  return res.data;
};

export const updateNote = async (id, { title, content, categoryIds }) => {
  const res = await api.put(`/notes/${id}`, {
    title,
    content,
    categoryIds,
  });
  return res.data;
};

export const removeNote = async (id) => {
  await api.delete(`/notes/${id}`);
};

export const toggleArchive = async (id) => {
  const res = await api.patch(`/notes/${id}/archive`);
  return res.data;
};

/* ===================== GESTIÓN DE CATEGORÍAS ===================== */

export const getCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};

export default api;