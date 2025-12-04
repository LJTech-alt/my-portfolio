import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

export default function App() {
  // THEME
  const [dark, setDark] = useState(false);
  const [showProjects, setShowProjects] = useState(true);

  // PERSONAL INFO
  const [personal, setPersonal] = useState(() =>
    JSON.parse(localStorage.getItem("personal")) || {
      name: "Lautaro Juarez",
      age: "19",
      school: "E.E.S.T N°5 Amancio Williams",
      specialization: "Informática",
    }
  );

  // HABILIDADES
  const [skills, setSkills] = useState(() =>
    JSON.parse(localStorage.getItem("skills")) || [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 80 },
      { name: "C++", level: 78 },
      { name: "Node.js", level: 75 },
      { name: "Linux & Redes", level: 88 },
      { name: "Mantenimiento HW/SW", level: 90 },
      { name: "Ciberseguridad", level: 70 },
    ]
  );

  // EXPERIENCIA
  const [experience, setExperience] = useState(() =>
    JSON.parse(localStorage.getItem("experience")) || [
      {
        year: "2025",
        title: "Pasantía PP IPP",
        where: "E.E.S.T N°5 Amancio Williams",
        desc: "Mantenimiento de PCs, despliegue de equipos y documentación.",
      },
      {
        year: "2025",
        title: "Servicio Técnico",
        where: "ECF.Technology",
        desc: "Atencion al cliente, asesoramiento tecnico y Limipieza y optimizacion de equipos informaticos.",
      },
    ]
  );

  // PROYECTOS
  const [projects, setProjects] = useState(() =>
    JSON.parse(localStorage.getItem("projects")) || [
      {
        id: 1,
        title: "React",
        desc: "Prácticas y proyectos hechos con React",
        tags: ["React"],
        link: "https://github.com/LJTech-alt/PDeISC/tree/main/React",
      },
      {
        id: 2,
        title: "JavaScript JS",
        desc: "Ejercicios y proyectos en JavaScript",
        tags: ["JavaScript"],
        link: "https://github.com/LJTech-alt/PDeISC/tree/main/Javascript%20JS",
      },
      {
        id: 3,
        title: "NodeJS",
        desc: "Trabajos con Node.js (Express, DHTML, etc.)",
        tags: ["Node.js"],
        link: "https://github.com/LJTech-alt/PDeISC/tree/main/NodeJS",
      },
    ]
  );

  // LOGROS
  const [achievements, setAchievements] = useState(() =>
    JSON.parse(localStorage.getItem("achievements")) || [
      "Desarrollo de proyectos web en React",
      "Armado y optimización de computadoras",
      "Mantenimiento HW/SW a nivel personal",
    ]
  );

  // EDIT MODE (global)
  const [editMode, setEditMode] = useState(false);

  // Persist theme class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Persist data to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("personal", JSON.stringify(personal));
  }, [personal]);

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem("experience", JSON.stringify(experience));
  }, [experience]);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("achievements", JSON.stringify(achievements));
  }, [achievements]);

  // Personal
  function updatePersonal(field, value) {
    setPersonal((p) => ({ ...p, [field]: value }));
  }

  function validatePersonal(field, value) {
  const trimmed = String(value).trim();

  if (field === "name") {
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]{2,}$/;
    if (!nameRegex.test(trimmed)) {
      alert("Nombre inválido: debe tener al menos 2 letras y no puede contener números.");
      return false;
    }
  }

  if (field === "specialization") {
    if (!trimmed) {
      alert("La especialización no puede quedar vacía.");
      return false;
    }
  }

  if (field === "school") {
    if (!trimmed) {
      alert("La escuela no puede quedar vacía.");
      return false;
    }
  }

  if (field === "age") {
    if (!/^\d{1,3}$/.test(trimmed)) {
      alert("Edad inválida: sólo números.");
      return false;
    }
    const n = Number(trimmed);
    if (n < 10 || n > 120) {
      alert("Edad inválida: debe estar entre 10 y 120.");
      return false;
    }
  }

  return true;
}

  // Skills
  function updateSkill(idx, newSkill) {
    setSkills((prev) => prev.map((s, i) => (i === idx ? { ...s, ...newSkill } : s)));
  }
  function addSkill() {
    setSkills((prev) => [...prev, { name: "Nueva habilidad", level: 50 }]);
  }
  function removeSkill(idx) {
    setSkills((prev) => prev.filter((_, i) => i !== idx));
  }

  // Experience
  function updateExperience(idx, newExp) {
    setExperience((prev) => prev.map((e, i) => (i === idx ? { ...e, ...newExp } : e)));
  }
  function addExperience() {
    setExperience((prev) => [
      ...prev,
      { year: new Date().getFullYear().toString(), title: "Nueva experiencia", where: "", desc: "" },
    ]);
  }
  function removeExperience(idx) {
    setExperience((prev) => prev.filter((_, i) => i !== idx));
  }

  // Projects
  function updateProject(idx, newProj) {
    setProjects((prev) => prev.map((p, i) => (i === idx ? { ...p, ...newProj } : p)));
  }
  function addProject() {
    const newId = projects.length ? Math.max(...projects.map((p) => p.id)) + 1 : 1;
    setProjects((prev) => [...prev, { id: newId, title: "Nuevo proyecto", desc: "", tags: [], link: "" }]);
  }
  function removeProject(idx) {
    setProjects((prev) => prev.filter((_, i) => i !== idx));
  }

  // Achievements
  function updateAchievement(idx, text) {
    setAchievements((prev) => prev.map((a, i) => (i === idx ? text : a)));
  }
  function addAchievement() {
    setAchievements((prev) => [...prev, "Nuevo logro"]);
  }
  function removeAchievement(idx) {
    setAchievements((prev) => prev.filter((_, i) => i !== idx));
  }

  // Small UI helpers
  function handleTagChange(projectIdx, tagIdx, newTag) {
    setProjects((prev) =>
      prev.map((p, i) =>
        i === projectIdx ? { ...p, tags: p.tags.map((t, ti) => (ti === tagIdx ? newTag : t)) } : p
      )
    );
  }
  function addTag(projectIdx) {
    setProjects((prev) =>
      prev.map((p, i) => (i === projectIdx ? { ...p, tags: [...p.tags, "tag"] } : p))
    );
  }
  function removeTag(projectIdx, tagIdx) {
    setProjects((prev) =>
      prev.map((p, i) => (i === projectIdx ? { ...p, tags: p.tags.filter((_, t) => t !== tagIdx) } : p))
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}
    >
      {/* TOP CONTROLS */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark((d) => !d)}
            className="px-3 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-500 transition"
          >
            {dark ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditMode((v) => !v)}
            className={`px-4 py-2 rounded-lg ${editMode ? "bg-green-600 text-white" : "bg-yellow-400"}`}
          >
            {editMode ? "Salir del modo edición" : "Editar página"}
          </button>
        </div>
      </div>

      {/* HEADER */}
      <header className="text-center py-8 px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-2"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {/* Inline editable name */}
          {editMode ? (
            <input
              value={personal.name}
              onChange={(e) => updatePersonal("name", e.target.value)}
              onBlur={(e) => validatePersonal("name", e.target.value)}
              className="text-4xl md:text-5xl font-bold bg-transparent border-b-2 border-indigo-300 focus:outline-none px-2"
            />
          ) : (
            personal.name
          )}
        </motion.h1>

        <p className="text-lg text-gray-500">
          {editMode ? (
            <span className="space-x-2">
              <input
                value={personal.specialization}
                onChange={(e) => updatePersonal("specialization", e.target.value)}
                onBlur={(e) => validatePersonal("specialization", e.target.value)}
                className="bg-transparent border-b border-gray-300 focus:outline-none px-1"
              />
              |
              <input
                value={personal.school}
                onChange={(e) => updatePersonal("school", e.target.value)}
                onBlur={(e) => validatePersonal("school", e.target.value)}
                className="bg-transparent border-b border-gray-300 focus:outline-none px-1"
              />
            </span>
          ) : (
            `${personal.specialization} | ${personal.school}`
          )}
        </p>
      </header>

      {/* DATOS PERSONALES */}
      <section className="py-8 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Datos Personales</h2>

        <ul className="space-y-2 text-lg">
          <li>
            📌 <strong>Nombre:</strong>{" "}
            {editMode ? (
              <input
                value={personal.name}
                onChange={(e) => updatePersonal("name", e.target.value)}
                onBlur={(e) => validatePersonal("name", e.target.value)}
                className="ml-2 border-b border-gray-300 px-1"
              />
            ) : (
              personal.name
            )}
          </li>

          <li>
            🎂 <strong>Edad:</strong>{" "}
            {editMode ? (
              <input
                value={personal.age}
                onChange={(e) => updatePersonal("age", e.target.value)}
                onBlur={(e) => {
                  if (!validatePersonal("age", e.target.value)) {
                    setPersonal((p) => ({ ...p })); // mantiene el valor anterior
                  }
                }}
                className="ml-2 border-b border-gray-300 px-1 w-20"
              />
            ) : (
              `${personal.age} años`
            )}
          </li>

          <li>
            🏫 <strong>Escuela:</strong>{" "}
            {editMode ? (
              <input
                value={personal.school}
                onChange={(e) => updatePersonal("school", e.target.value)}
                onBlur={(e) => validatePersonal("school", e.target.value)}
                className="ml-2 border-b border-gray-300 px-1"
              />
            ) : (
              personal.school
            )}
          </li>

          <li>
            💻 <strong>Especialización:</strong>{" "}
            {editMode ? (
              <input
                value={personal.specialization}
                onChange={(e) => updatePersonal("specialization", e.target.value)}
                onBlur={(e) => validatePersonal("specialization", e.target.value)}
                className="ml-2 border-b border-gray-300 px-1"
              />
            ) : (
              personal.specialization
            )}
          </li>
        </ul>
      </section>

      {/* HABILIDADES */}
      <section className="py-8 px-4 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Habilidades</h2>
          {editMode && (
            <button onClick={addSkill} className="px-3 py-1 bg-green-600 text-white rounded">
              ➕ Agregar habilidad
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              className="bg-indigo-600 p-4 rounded-lg text-center text-white hover:scale-105 transition-transform"
              whileHover={{ scale: 1.02 }}
            >
              {editMode ? (
                <div className="space-y-2">
                  <input
                    value={skill.name}
                    onChange={(e) => updateSkill(idx, { name: e.target.value })}
                    className="w-full text-black px-2 py-1 rounded"
                  />
                  <div className="flex items-center gap-2 justify-center">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) => updateSkill(idx, { level: Number(e.target.value) })}
                    />
                    <span className="text-sm">{skill.level}%</span>
                  </div>
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => removeSkill(idx)}
                      className="px-2 py-1 bg-red-500 rounded text-sm"
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="font-bold">{skill.name}</h3>
                  <p>{skill.level}%</p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* LOGROS */}
      <section className="py-8 px-4 bg-gray-100 dark:bg-gray-800 max-w-6xl mx-auto rounded-lg my-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Logros</h2>
          {editMode && (
            <button onClick={addAchievement} className="px-3 py-1 bg-green-600 text-white rounded">
              ➕ Agregar logro
            </button>
          )}
        </div>

        <ul className="list-disc pl-6 space-y-2 text-lg">
          {achievements.map((logro, idx) => (
            <li key={idx} className="flex items-start gap-3">
              {editMode ? (
                <>
                  <input
                    value={logro}
                    onChange={(e) => updateAchievement(idx, e.target.value)}
                    className="w-full bg-transparent border-b border-gray-300 px-1"
                  />
                  <button onClick={() => removeAchievement(idx)} className="ml-2 text-red-500">
                    Borrar
                  </button>
                </>
              ) : (
                logro
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* EXPERIENCIA */}
      <section className="py-8 px-4 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Experiencia</h2>
          {editMode && (
            <button onClick={addExperience} className="px-3 py-1 bg-green-600 text-white rounded">
              ➕ Agregar experiencia
            </button>
          )}
        </div>

        <ul className="space-y-4">
          {experience.map((exp, idx) => (
            <motion.li
              key={idx}
              className="bg-gray-200 dark:bg-gray-700 p-4 rounded-lg"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.12 }}
            >
              {editMode ? (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      value={exp.year}
                      onChange={(e) => updateExperience(idx, { year: e.target.value })}
                      className="border-b px-1"
                    />
                    <input
                      value={exp.title}
                      onChange={(e) => updateExperience(idx, { title: e.target.value })}
                      className="border-b px-1 flex-1"
                    />
                    <input
                      value={exp.where}
                      onChange={(e) => updateExperience(idx, { where: e.target.value })}
                      className="border-b px-1"
                    />
                  </div>
                  <textarea
                    value={exp.desc}
                    onChange={(e) => updateExperience(idx, { desc: e.target.value })}
                    className="w-full border px-2 py-1"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => removeExperience(idx)} className="px-2 py-1 bg-red-500 rounded">
                      Borrar
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <strong>
                    {exp.year} - {exp.title}
                  </strong>{" "}
                  en {exp.where}: {exp.desc}
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </section>

      {/* PROYECTOS */}
      <section className="py-8 px-4 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Proyectos</h2>
          <div className="flex items-center gap-2">
            {editMode && (
              <button onClick={addProject} className="px-3 py-1 bg-green-600 text-white rounded">
                ➕ Agregar proyecto
              </button>
            )}
            <button
              onClick={() => setShowProjects((s) => !s)}
              className="px-3 py-1 bg-indigo-600 text-white rounded"
            >
              {showProjects ? "Ocultar Proyectos" : "Mostrar Proyectos"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showProjects && (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {projects.map((p, idx) => (
                <motion.div
                  key={p.id}
                  className="bg-gray-200 dark:bg-gray-700 p-6 rounded-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  {editMode ? (
                    <div className="space-y-2">
                      <input
                        value={p.title}
                        onChange={(e) => updateProject(idx, { title: e.target.value })}
                        className="w-full border-b px-1"
                      />
                      <input
                        value={p.link}
                        onChange={(e) => updateProject(idx, { link: e.target.value })}
                        className="w-full border-b px-1"
                      />
                      <textarea
                        value={p.desc}
                        onChange={(e) => updateProject(idx, { desc: e.target.value })}
                        className="w-full border px-2 py-1"
                      />
                      <div className="flex gap-2 flex-wrap">
                        {p.tags.map((tag, tIdx) => (
                          <div key={tIdx} className="flex items-center gap-2">
                            <input
                              value={tag}
                              onChange={(e) => {
                                // replace tag
                                const newTags = [...p.tags];
                                newTags[tIdx] = e.target.value;
                                updateProject(idx, { tags: newTags });
                              }}
                              className="border px-1"
                            />
                            <button
                              onClick={() =>
                                updateProject(idx, { tags: p.tags.filter((_, ti) => ti !== tIdx) })
                              }
                              className="px-2 py-0.5 bg-red-500 text-white rounded"
                            >
                              x
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => updateProject(idx, { tags: [...p.tags, "nuevo"] })}
                          className="px-2 py-0.5 bg-green-600 text-white rounded"
                        >
                          + tag
                        </button>
                      </div>

                      <div className="flex gap-2 mt-2">
                        <button onClick={() => removeProject(idx)} className="px-2 py-1 bg-red-500 rounded">
                          Borrar proyecto
                        </button>
                      </div>
                    </div>
                  ) : (
                    <a href={p.link || "#"} target="_blank" rel="noreferrer" className="block">
                      <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                      <p className="mb-2">{p.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span key={tag} className="bg-purple-600 px-2 py-1 rounded text-sm text-white">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-400 py-6">
        &copy; {new Date().getFullYear()}{" "}
        {editMode ? (
          <input
            value={personal.name}
            onChange={(e) => updatePersonal("name", e.target.value)}
            className="border-b px-1"
          />
        ) : (
          personal.name
        )}
        . Todos los derechos reservados.
      </footer>
    </div>
  );
}