import React, { useState } from "react";
import Swal from "sweetalert2";

function isValidURL(url) {
  if (!url) return true;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function ProjectEdit({ project, projects, updateProject, onClose }) {
  const [title, setTitle] = useState(project.title || "");
  const [desc, setDesc] = useState(project.desc || "");
  const [tagsText, setTagsText] = useState((project.tags || []).join(", "));
  const [link, setLink] = useState(project.link || "");

  function validate() {
    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      Swal.fire("Título inválido", "El título debe tener al menos 2 caracteres.", "error");
      return false;
    }
    // avoid duplicating title with other projects (allow same title if same id)
    if (projects.some(p => p.id !== project.id && p.title.toLowerCase() === trimmedTitle.toLowerCase())) {
      Swal.fire("Proyecto duplicado", "Ya existe otro proyecto con ese título.", "error");
      return false;
    }
    const tags = tagsText.split(",").map(t => t.trim()).filter(Boolean);
    if (!tags.length) {
      Swal.fire("Tags requeridos", "Agregá al menos un tag (separados por comas).", "error");
      return false;
    }
    if (!isValidURL(link)) {
      Swal.fire("Link inválido", "El link no es una URL válida.", "error");
      return false;
    }
    return true;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const updated = {
      ...project,
      title: title.trim(),
      desc: desc.trim(),
      tags: tagsText.split(",").map(t => t.trim()).filter(Boolean),
      link: link.trim(),
    };

    updateProject(updated);
    Swal.fire("Guardado", "Proyecto actualizado correctamente.", "success");
    if (onClose) onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white dark:bg-gray-800 p-4 rounded shadow">
      <div>
        <label className="block text-sm mb-1">Título *</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border px-2 py-1 rounded" />
      </div>

      <div>
        <label className="block text-sm mb-1">Descripción</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full border px-2 py-1 rounded" rows="3" />
      </div>

      <div>
        <label className="block text-sm mb-1">Tags * (separados por comas)</label>
        <input value={tagsText} onChange={(e) => setTagsText(e.target.value)} className="w-full border px-2 py-1 rounded" />
      </div>

      <div>
        <label className="block text-sm mb-1">Link (opcional)</label>
        <input value={link} onChange={(e) => setLink(e.target.value)} className="w-full border px-2 py-1 rounded" />
      </div>

      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Guardar</button>
      </div>
    </form>
  );
}