import React from "react";

export default function ProjectDetail({ project }) {
  if (!project) return <div className="text-center py-6">Proyecto no encontrado</div>;

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
      <p className="mb-3">{project.desc || "Sin descripción"}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {project.tags.map((t, i) => (
          <span key={i} className="bg-purple-600 text-white px-2 py-1 rounded text-sm">{t}</span>
        ))}
      </div>

      {project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="text-indigo-600">
          Abrir link
        </a>
      )}
    </div>
  );
}
