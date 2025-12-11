import React from "react";
import Swal from "sweetalert2";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";

export default function ProjectList({ projects, onEdit, onDelete, onOpen }) {
  // onEdit(project), onDelete(projectId), onOpen(project)

  const handleDelete = (project) => {
    Swal.fire({
      title: "¿Eliminar proyecto?",
      text: `¿Estás seguro que querés eliminar "${project.title}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(project.id);
        Swal.fire("Eliminado", "El proyecto fue eliminado.", "success");
      }
    });
  };

  if (!projects.length) {
    return (
      <div className="py-8 text-center text-gray-500">No hay proyectos aún.</div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <div key={p.id} className="bg-gray-200 dark:bg-gray-700 p-4 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-2">{p.title}</h3>
          <p className="mb-3 text-sm text-gray-700 dark:text-gray-300">
            {p.desc || "Sin descripción"}
          </p>

          <div className="flex flex-wrap gap-2 mb-3">
            {p.tags && p.tags.length
              ? p.tags.map((t, i) => (
                  <span key={i} className="bg-purple-600 text-white px-2 py-1 rounded text-sm">
                    {t}
                  </span>
                ))
              : <span className="text-sm text-gray-500">Sin tags</span>}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <button
                onClick={() => onOpen(p)}
                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-500"
              >
                Ver
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(p)}
                title="Editar"
                className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-500"
              >
                <PencilSquareIcon className="h-5 w-5" />
              </button>

              <button
                onClick={() => handleDelete(p)}
                title="Borrar"
                className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-500"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {p.link ? (
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block text-indigo-700 dark:text-indigo-300 text-sm"
            >
              Abrir link
            </a>
          ) : null}
        </div>
      ))}
    </div>
  );
}