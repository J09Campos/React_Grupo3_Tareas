import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");
  const [filter, setFilter] = useState("Todos");

  useEffect(() => {
    const tareasGuardadas = localStorage.getItem("tareas");
    if (tareasGuardadas) {
      setTareas(JSON.parse(tareasGuardadas));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const AgregarNuevaTarea = (e) => {
    e.preventDefault();
    if (texto.trim() === "") return;

    const nuevaTarea = {
      id: crypto.randomUUID(),
      titulo: texto,
      completada: false,
    };

    setTareas([...tareas, nuevaTarea]);
    setTexto("");
  };

  const CambiarEstado = (id) => {
    setTareas(
      tareas.map(tarea =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const EliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  const tareasFiltradas = tareas.filter(t => {
    if (filter === "Pendientes") return !t.completada;
    if (filter === "Hechos") return t.completada;
    return true;
  });

  const tareasCompletadas = tareas.filter(t => t.completada).length;
  const tareasPendientes = tareas.filter(t => !t.completada).length;

  return (
    <>
      <div className="fondo-animado">
        <div className="geometria"></div>
        <div className="geometria"></div>
        <div className="geometria"></div>
        <div className="geometria"></div>
        <div className="geometria"></div>
        <div className="geometria"></div>
      </div>

      <div className="container">
        <div className="header">
          <h1>Gestor de Tareas</h1>
          <div className="stats">
            <div className="stat-item">
              <span>Total</span>
              <span className="stat-number">{tareas.length}</span>
            </div>
            <div className="stat-item">
              <span>Pendientes</span>
              <span className="stat-number">{tareasPendientes}</span>
            </div>
            <div className="stat-item">
              <span>Completadas</span>
              <span className="stat-number">{tareasCompletadas}</span>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="filtros">
            <button 
              onClick={() => setFilter("Todos")}
              className={filter === "Todos" ? "active" : ""}
            >
              Todas las tareas
            </button>
            <button 
              onClick={() => setFilter("Pendientes")}
              className={filter === "Pendientes" ? "active" : ""}
            >
              Pendientes
            </button>
            <button 
              onClick={() => setFilter("Hechos")}
              className={filter === "Hechos" ? "active" : ""}
            >
              Completadas
            </button>
          </div>

          <div className="form-container">
            <form onSubmit={AgregarNuevaTarea}>
              <div className="input-wrapper">
                <input
                  type="text"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder="Escribe una nueva tarea..."
                />
              </div>
              <button type="submit">Agregar Tarea</button>
            </form>
          </div>

          <div className="tasks-container">
            {tareasFiltradas.length === 0 ? (
              <div className="mensaje-vacio">
                {filter === "Todos" && "No tienes tareas registradas. ¡Comienza agregando una!"}
                {filter === "Pendientes" && "¡Excelente! No tienes tareas pendientes."}
                {filter === "Hechos" && "Aún no has completado ninguna tarea."}
              </div>
            ) : (
              <ul>
                {tareasFiltradas.map((tarea) => (
                  <li key={tarea.id}>
                    <div className="checkbox-wrapper">
                      <input
                        type="checkbox"
                        checked={tarea.completada}
                        onChange={() => CambiarEstado(tarea.id)}
                      />
                    </div>

                    <span
                      style={{
                        textDecoration: tarea.completada ? "line-through" : "none",
                        opacity: tarea.completada ? 0.6 : 1,
                      }}
                    >
                      {tarea.titulo}
                    </span>

                    <button 
                      className="delete-btn"
                      onClick={() => EliminarTarea(tarea.id)}
                    >
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {tareas.length > 0 && (
            <div className="footer">
              <div className="counter">
                <span className="counter-number">{tareasPendientes}</span> de{" "}
                <span className="counter-number">{tareas.length}</span> tareas pendientes
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;