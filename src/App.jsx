import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import ProjectEdit from "./components/ProjectEdit";
import ProjectDetail from "./components/ProjectDetail";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import "./index.css";

export default function App() {
  // THEME
  const [dark, setDark] = useState(false);
  const [showProjects, setShowProjects] = useState(true);

  // PERSONAL INFO
  const prevPersonalRef = useRef({});
  const [personal, setPersonal] = useState(
    () =>
      JSON.parse(localStorage.getItem("personal")) || {
        name: "Lautaro Juarez",
        age: "19",
        school: "E.E.S.T N°5 Amancio Williams",
        specialization: "Informática",
      }
  );

  // HABILIDADES
  const prevSkillsRef = useRef({});
  const [skills, setSkills] = useState(
    () =>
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
  const prevExperienceRef = useRef({});
  const [experience, setExperience] = useState(
    () =>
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
  const [projects, setProjects] = useState(
    () =>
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
  const prevAchievementsRef = useRef({});
  const [achievements, setAchievements] = useState(
    () =>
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

    const error = (msg) => {
      Swal.fire({
        title: "Error",
        text: msg,
        icon: "error",
        confirmButtonColor: "#d33",
      });
      return false;
    };

    if (field === "name") {
      const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]{2,}$/;
      if (!nameRegex.test(trimmed))
        return error("Nombre inválido: al menos 2 letras y sin números.");
    }

    if (field === "specialization") {
      if (!trimmed) return error("La especialización no puede quedar vacía.");
    }

    if (field === "school") {
      if (!trimmed) return error("La escuela no puede quedar vacía.");
    }

    if (field === "age") {
      if (!/^\d{1,3}$/.test(trimmed))
        return error("Edad inválida: solo números.");
      const n = Number(trimmed);
      if (n < 10 || n > 120)
        return error("Edad inválida: debe estar entre 10 y 120.");
    }

    return true;
  }

  // Skills
  function updateSkill(idx, newSkill) {
    setSkills((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, ...newSkill } : s))
    );
  }
  function addSkill() {
    const newSkill = { name: "Nueva habilidad", level: 50 };
    setSkills((prev) => [...prev, newSkill]);
    Swal.fire({
      title: "Habilidad creada",
      text: "Editala para personalizarla.",
      icon: "success",
      timer: 900
    });
  }


  async function removeSkill(idx) {
    const result = await Swal.fire({
      title: "¿Eliminar habilidad?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sí, borrar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      setSkills((prev) => prev.filter((_, i) => i !== idx));
      Swal.fire("Eliminado", "La habilidad fue eliminada.", "success");
    }
  }

  // Experience
  function updateExperience(idx, newExp) {
    setExperience((prev) =>
      prev.map((e, i) => (i === idx ? { ...e, ...newExp } : e))
    );
  }
  function addExperience() {
    setExperience((prev) => [
      ...prev,
      {
        year: new Date().getFullYear().toString(),
        title: "Nueva experiencia",
        where: "Lugar no especificado",
        desc: "Descripción pendiente.",
      },
    ]);
    Swal.fire("Experiencia añadida", "Ya podés editarla.", "success");
  }
  async function removeExperience(idx) {
    const result = await Swal.fire({
      title: "¿Eliminar experiencia?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sí, borrar",
    });

    if (result.isConfirmed) {
      setExperience((prev) => prev.filter((_, i) => i !== idx));
      Swal.fire("Eliminado", "La experiencia fue eliminada.", "success");
    }
  }

  // Projects
  function updateProject(idx, newProj) {
    setProjects((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, ...newProj } : p))
    );
  }
  function addProject() {
    const newId = projects.length
      ? Math.max(...projects.map((p) => p.id)) + 1
      : 1;
    setProjects((prev) => [
      ...prev,
      { id: newId, title: "Nuevo proyecto", desc: "", tags: [], link: "" },
    ]);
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
    Swal.fire("Logro añadido", "Editalo a tu gusto.", "success");
  }
  async function removeAchievement(idx) {
    const result = await Swal.fire({
      title: "¿Eliminar logro?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e3342f",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sí, borrar",
    });

    if (result.isConfirmed) {
      setAchievements((prev) => prev.filter((_, i) => i !== idx));
      Swal.fire("Eliminado", "El logro ha sido eliminado.", "success");
    }
  }

  // Small UI helpers
  function handleTagChange(projectIdx, tagIdx, newTag) {
    setProjects((prev) =>
      prev.map((p, i) =>
        i === projectIdx
          ? { ...p, tags: p.tags.map((t, ti) => (ti === tagIdx ? newTag : t)) }
          : p
      )
    );
  }
  function addTag(projectIdx) {
    setProjects((prev) =>
      prev.map((p, i) =>
        i === projectIdx ? { ...p, tags: [...p.tags, "tag"] } : p
      )
    );
  }
  function removeTag(projectIdx, tagIdx) {
    setProjects((prev) =>
      prev.map((p, i) =>
        i === projectIdx
          ? { ...p, tags: p.tags.filter((_, t) => t !== tagIdx) }
          : p
      )
    );
  }

  function addProjectObj(project) {
    setProjects((prev) => [...prev, project]);
  }

  // Actualizar proyecto por id
  function updateProjectObj(updatedProject) {
    setProjects((prev) =>
      prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
    );
  }

  // Borrar por id
  function deleteProjectById(id) {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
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
            className={`px-4 py-2 rounded-lg ${editMode ? "bg-green-600 text-white" : "bg-yellow-400"
              }`}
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
              onFocus={() => {
                prevPersonalRef.current.name = personal.name;
              }}
              onBlur={(e) => {
                const ok = validatePersonal("name", e.target.value);
                if (!ok) {
                  // revertir al valor anterior si es inválido
                  setPersonal((p) => ({
                    ...p,
                    name: prevPersonalRef.current.name,
                  }));
                } else {
                  // opcional: notificar guardado
                  Swal.fire({
                    title: "Guardado",
                    text: "Nombre actualizado.",
                    icon: "success",
                    timer: 1200,
                    showConfirmButton: false,
                  });
                }
              }}
              className="ml-2 border-b border-gray-300 px-1"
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
                onChange={(e) =>
                  updatePersonal("specialization", e.target.value)
                }
                onBlur={(e) =>
                  validatePersonal("specialization", e.target.value)
                }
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
                onFocus={() => {
                  prevPersonalRef.current.name = personal.name;
                }}
                onBlur={(e) => {
                  const ok = validatePersonal("name", e.target.value);
                  if (!ok) {
                    // revertir al valor anterior si es inválido
                    setPersonal((p) => ({
                      ...p,
                      name: prevPersonalRef.current.name,
                    }));
                  } else {
                    // opcional: notificar guardado
                    Swal.fire({
                      title: "Guardado",
                      text: "Nombre actualizado.",
                      icon: "success",
                      timer: 1200,
                      showConfirmButton: false,
                    });
                  }
                }}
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
                onFocus={() => { prevPersonalRef.current.age = personal.age; }}
                onBlur={(e) => {
                  const ok = validatePersonal("age", e.target.value);
                  if (!ok) {
                    setPersonal(p => ({ ...p, age: prevPersonalRef.current.age || "19" }));
                  } else {
                    Swal.fire({ title: "Guardado", text: "Edad actualizada.", icon: "success", timer: 900, showConfirmButton: false });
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
                onFocus={() => { prevPersonalRef.current.school = personal.school; }}
                onBlur={(e) => {
                  const trimmed = e.target.value.trim();

                  // formato válido: E.E.S.T N°5 Amancio Williams (o sin parte final)
                  const regex = /^E\.E\.S\.T\s*N°\s*\d+(.*)?$/i;

                  if (!regex.test(trimmed)) {
                    Swal.fire({
                      title: "Error",
                      text: "Formato de escuela inválido. Ejemplo: E.E.S.T N°5 Amancio Williams",
                      icon: "error"
                    });

                    setPersonal(p => ({
                      ...p,
                      school:
                        prevPersonalRef.current.school ||
                        "E.E.S.T N°5 Amancio Williams"
                    }));

                    return;
                  }

                  Swal.fire({
                    title: "Guardado",
                    text: "Escuela actualizada.",
                    icon: "success",
                    timer: 900,
                    showConfirmButton: false
                  });
                }}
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
                onFocus={() => { prevPersonalRef.current.specialization = personal.specialization; }}
                onBlur={(e) => {
                  const value = e.target.value.trim().toLowerCase();

                  const valid = ["informatica", "informática", "electronica", "electrónica"];

                  if (!valid.includes(value)) {
                    Swal.fire({
                      title: "Error",
                      text: "Especialización inválida. Debe ser Informática o Electrónica.",
                      icon: "error"
                    });

                    setPersonal(p => ({
                      ...p,
                      specialization:
                        prevPersonalRef.current.specialization ||
                        "Informática"
                    }));

                    return;
                  }

                  Swal.fire({
                    title: "Guardado",
                    text: "Especialización actualizada.",
                    icon: "success",
                    timer: 900,
                    showConfirmButton: false
                  });
                }}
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
            <button
              onClick={addSkill}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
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
                    onFocus={() => {
                      prevSkillsRef.current[idx] = skill.name;
                    }}
                    onBlur={(e) => {
                      const trimmed = String(e.target.value).trim();
                      if (trimmed.length < 2) {
                        Swal.fire({
                          title: "Error",
                          text: "El nombre de la habilidad debe tener al menos 2 caracteres.",
                          icon: "error",
                          confirmButtonColor: "#d33",
                        });
                        // revertir
                        updateSkill(idx, {
                          name: prevSkillsRef.current[idx] ?? "Nueva habilidad",
                        });
                        return;
                      }
                      // opcional: confirmar guardado (pequeño toast)
                      Swal.fire({
                        title: "Guardado",
                        text: "Habilidad actualizada.",
                        icon: "success",
                        timer: 900,
                        showConfirmButton: false,
                      });
                    }}
                    className="w-full text-black px-2 py-1 rounded"
                  />
                  <div className="flex items-center gap-2 justify-center">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) =>
                        updateSkill(idx, { level: Number(e.target.value) })
                      }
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
            <button
              onClick={addAchievement}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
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
                    onFocus={() => {
                      prevAchievementsRef.current[idx] = logro;
                    }}
                    onBlur={(e) => {
                      const trimmed = String(e.target.value).trim();
                      if (!trimmed) {
                        Swal.fire({
                          title: "Error",
                          text: "El logro no puede quedar vacío.",
                          icon: "error",
                          confirmButtonColor: "#d33",
                        });
                        updateAchievement(
                          idx,
                          prevAchievementsRef.current[idx] ?? "Nuevo logro"
                        );
                        return;
                      }
                      Swal.fire({
                        title: "Guardado",
                        text: "Logro actualizado.",
                        icon: "success",
                        timer: 900,
                        showConfirmButton: false,
                      });
                    }}
                    className="w-full bg-transparent border-b border-gray-300 px-1"
                  />

                  <button
                    onClick={() => removeAchievement(idx)}
                    className="ml-2 text-red-500"
                  >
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
            <button
              onClick={addExperience}
              className="px-3 py-1 bg-green-600 text-white rounded"
            >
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
                      onChange={(e) =>
                        updateExperience(idx, { year: e.target.value })
                      }
                      onFocus={() => {
                        prevExperienceRef.current[idx] =
                          prevExperienceRef.current[idx] || {};
                        prevExperienceRef.current[idx].year = exp.year;
                      }}
                      onBlur={(e) => {
                        const trimmed = String(e.target.value).trim();
                        if (!/^\d{4}$/.test(trimmed)) {
                          Swal.fire({
                            title: "Error",
                            text: "Año inválido: debe tener 4 dígitos (ej. 2025).",
                            icon: "error",
                            confirmButtonColor: "#d33",
                          });
                          updateExperience(idx, {
                            year:
                              prevExperienceRef.current[idx]?.year ??
                              new Date().getFullYear().toString(),
                          });
                          return;
                        }
                        Swal.fire({
                          title: "Guardado",
                          text: "Año actualizado.",
                          icon: "success",
                          timer: 900,
                          showConfirmButton: false,
                        });
                      }}
                      className="border-b px-1"
                    />

                    <input
                      value={exp.title}
                      onChange={(e) =>
                        updateExperience(idx, { title: e.target.value })
                      }
                      onFocus={() => {
                        prevExperienceRef.current[idx] =
                          prevExperienceRef.current[idx] || {};
                        prevExperienceRef.current[idx].title = exp.title;
                      }}
                      onBlur={(e) => {
                        const trimmed = String(e.target.value).trim();
                        if (trimmed.length < 3) {
                          Swal.fire({
                            title: "Error",
                            text: "El título debe tener al menos 3 caracteres.",
                            icon: "error",
                            confirmButtonColor: "#d33",
                          });
                          updateExperience(idx, {
                            title:
                              prevExperienceRef.current[idx]?.title ??
                              "Nueva experiencia",
                          });
                          return;
                        }
                        Swal.fire({
                          title: "Guardado",
                          text: "Título actualizado.",
                          icon: "success",
                          timer: 900,
                          showConfirmButton: false,
                        });
                      }}
                      className="border-b px-1 flex-1"
                    />
                  </div>
                  <textarea
                    value={exp.desc}
                    onChange={(e) => updateExperience(idx, { desc: e.target.value })}
                    onFocus={() => {
                      prevExperienceRef.current[idx] = prevExperienceRef.current[idx] || {};
                      prevExperienceRef.current[idx].desc = exp.desc;
                    }}
                    onBlur={(e) => {
                      const trimmed = String(e.target.value).trim();
                      if (trimmed.length < 5) {
                        Swal.fire({
                          title: "Error",
                          text: "La descripción debe tener al menos 5 caracteres.",
                          icon: "error"
                        });

                        updateExperience(idx, {
                          desc:
                            prevExperienceRef.current[idx]?.desc ||
                            "Descripción pendiente."
                        });
                        return;
                      }

                      Swal.fire({
                        title: "Guardado",
                        text: "Descripción actualizada.",
                        icon: "success",
                        timer: 900,
                        showConfirmButton: false
                      });
                    }}
                    className="w-full border px-2 py-1"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => removeExperience(idx)}
                      className="px-2 py-1 bg-red-500 rounded"
                    >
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
            <button
              onClick={() => setShowProjects((s) => !s)}
              className="px-3 py-1 bg-indigo-600 text-white rounded"
            >
              {showProjects ? "Ocultar Proyectos" : "Mostrar Proyectos"}
            </button>
          </div>
        </div>

        {/* Crear formulario en línea (se ve/oculta con editMode o con un botón) */}
        {editMode && (
          <div className="mb-6">
            <ProjectForm projects={projects} addProject={addProjectObj} />
          </div>
        )}

        {showProjects && (
          <div>
            <ProjectList
              projects={projects}
              onEdit={(project) => {
                // abrir SweetAlert con formulario edit (usamos un modal-like)
                Swal.fire({
                  title: "Editar proyecto",
                  html: '<div id="swal-edit-root"></div>',
                  showConfirmButton: false,
                  didOpen: () => {
                    // renderizar el componente Edit dentro del modal
                    import("react-dom/client").then(({ createRoot }) => {
                      const container =
                        document.getElementById("swal-edit-root");
                      const root = createRoot(container);
                      root.render(
                        <ProjectEdit
                          project={project}
                          projects={projects}
                          updateProject={(updated) => {
                            updateProjectObj(updated);
                            root.unmount();
                            Swal.close();
                            Swal.fire(
                              "Guardado",
                              "Proyecto actualizado.",
                              "success"
                            );
                          }}
                          onClose={() => {
                            root.unmount();
                            Swal.close();
                          }}
                        />
                      );
                    });
                  },
                });
              }}
              onDelete={(id) => deleteProjectById(id)}
              onOpen={(project) => {
                Swal.fire({
                  title: project.title,
                  html: `<div id="swal-detail-root"></div>`,
                  showConfirmButton: false,
                  didOpen: () => {
                    import("react-dom/client").then(({ createRoot }) => {
                      const container =
                        document.getElementById("swal-detail-root");
                      const root = createRoot(container);
                      root.render(<ProjectDetail project={project} />);
                    });
                  },
                });
              }}
            />
          </div>
        )}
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
