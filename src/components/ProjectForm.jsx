import React, { useState } from "react";
import Swal from "sweetalert2";

function isValidURL(url) {
  if (!url) return true; // optional field allowed
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export default function ProjectForm({ projects, addProject, onClose }) {
  // projects: array to check duplicates
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tagsText, setTagsText] = useState(""); // comma separated
  const [link, setLink] = useState("");

  function validate() {
    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      Swal.fire("Título inválido", "El título debe tener al menos 2 caracteres.", "error");
      return false;
    }
    if (/\d+$/.test(trimmedTitle) && /^[0-9]+$/.test(trimmedTitle)) {
      Swal.fire("Título inválido", "El título no puede ser sólo números.", "error");
      return false;
    }
    if (projects.some(p => p.title.toLowerCase() === trimmedTitle.toLowerCase())) {
      Swal.fire("Proyecto duplicado", "Ya existe un proyecto con ese título.", "error");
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

    const newProject = {
      id: Date.now(),
      title: title.trim(),
      desc: desc.trim(),
      tags: tagsText.split(",").map(t => t.trim()).filter(Boolean),
      link: link.trim(),
    };

    addProject(newProject);
    Swal.fire("Creado", "Proyecto creado correctamente.", "success");
    // reset form
    setTitle("");
    setDesc("");
    setTagsText("");
    setLink("");
    if (onClose) onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white dark:bg-gray-800 p-4 rounded shadow">
      <div>
        <label className="block text-sm mb-1">Título *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border px-2 py-1 rounded"
          placeholder="Ej: Mi portfolio en React"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Descripción</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full border px-2 py-1 rounded"
          rows="3"
          placeholder="Descripción corta..."
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Tags * (separados por comas)</label>
        <input
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
          className="w-full border px-2 py-1 rounded"
          placeholder="React, JavaScript, Node.js"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Link (opcional)</label>
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="w-full border px-2 py-1 rounded"
          placeholder="https://github.com/..."
        />
      </div>

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={() => {
            setTitle(""); setDesc(""); setTagsText(""); setLink("");
            if (onClose) onClose();
          }}
          className="px-4 py-2 bg-gray-300 rounded"
        >
          Cancelar
        </button>

        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
          Crear proyecto
        </button>
      </div>
    </form>
  );
}