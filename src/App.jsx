import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "Pending"
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("projects"));
    if (saved) setProjects(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProject = () => {
    if (!form.title || !form.dueDate) return;
    setProjects([...projects, { ...form, id: Date.now() }]);
    setForm({ title: "", description: "", dueDate: "", status: "Pending" });
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const updateStatus = (id, status) => {
    setProjects(
      projects.map(p => p.id === id ? { ...p, status } : p)
    );
  };

  return (
    <div className="app">
      <h1>📋 Personal Project Planner</h1>

      <div className="form">
        <input
          name="title"
          placeholder="Project title"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <button onClick={addProject}>Add Project</button>
      </div>

      <div className="project-list">
        {projects.map(p => (
          <div className={`project ${p.status.replace(" ", "")}`} key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p>📅 {p.dueDate}</p>

            <select
              value={p.status}
              onChange={(e) => updateStatus(p.id, e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

            <button className="delete" onClick={() => deleteProject(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
