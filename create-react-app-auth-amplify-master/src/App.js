import React, { useEffect, useState } from 'react';
import './App.css';

const initialTasks = [
  { id: 1, title: 'Revisar propuesta comercial', project: 'Marketing', due: 'Hoy', done: false },
  { id: 2, title: 'Actualizar indicadores', project: 'Operaciones', due: 'Hoy', done: true },
  { id: 3, title: 'Preparar reunion semanal', project: 'Equipo', due: 'Mañana', done: false },
];

function Icon({ name }) {
  const paths = {
    grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
    check: 'M9 11l3 3L22 4',
    chart: 'M4 20V10m6 10V4m6 16v-7m6 7V7',
    team: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m7-10a4 4 0 100-8 4 4 0 000 8zm13 10v-2a4 4 0 00-3-3.87m-2-11.92a4 4 0 010 7.75',
    calendar: 'M3 4h18v17H3zM16 2v4M8 2v4M3 9h18',
    settings: 'M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06-1.42 1.42-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V20h-2v-.08a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06-1.42-1.42.06-.06A1.65 1.65 0 009.6 15a1.65 1.65 0 00-1.51-1H8v-2h.09A1.65 1.65 0 009.6 11a1.65 1.65 0 00-.33-1.82l-.06-.06 1.42-1.42.06.06A1.65 1.65 0 0012.51 8a1.65 1.65 0 001-1.51V6h2v.49a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06 1.42 1.42-.06.06A1.65 1.65 0 0019.4 11a1.65 1.65 0 001.51 1H21v2h-.09A1.65 1.65 0 0019.4 15z',
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function App() {
  const [session, setSession] = useState(() => localStorage.getItem('pulse-session'));
  const [activeView, setActiveView] = useState('Resumen');
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pulse-tasks')) || initialTasks;
    } catch (_) {
      return initialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem('pulse-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (!email || !password || (mode === 'register' && !name)) {
      setError('Completa todos los campos.');
      return;
    }
    const displayName = mode === 'register' ? name : (email.split('@')[0] || 'Usuario');
    localStorage.setItem('pulse-session', displayName);
    setSession(displayName);
  };

  const logout = () => {
    localStorage.removeItem('pulse-session');
    setSession(null);
  };

  const toggleTask = (id) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  };

  const addTask = () => {
    setTasks((current) => [...current, {
      id: Date.now(),
      title: 'Nueva tarea',
      project: 'Personal',
      due: 'Hoy',
      done: false,
    }]);
  };

  if (!session) {
    return (
      <main className="auth-shell">
        <section className="auth-showcase">
          <div className="brand"><span className="brand-mark">P</span><span>pulse</span></div>
          <div className="showcase-copy">
            <p className="eyebrow">ESPACIO DE TRABAJO</p>
            <h1>Organiza tus ideas.<br />Impulsa tus resultados.</h1>
            <p>Gestiona proyectos, tareas y prioridades en un solo lugar.</p>
          </div>
        </section>
        <section className="auth-panel">
          <div className="auth-card">
            <div className="auth-mobile-brand"><span className="brand-mark">P</span><span>pulse</span></div>
            <p className="eyebrow">{mode === 'login' ? 'BIENVENIDO DE NUEVO' : 'CREAR CUENTA'}</p>
            <h2>{mode === 'login' ? 'Inicia sesión' : 'Comienza gratis'}</h2>
            <form onSubmit={handleSubmit}>
              {mode === 'register' && (
                <label>Nombre completo
                  <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Tu nombre" />
                </label>
              )}
              <label>Correo electrónico
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@empresa.com" />
              </label>
              <label>Contraseña
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 6 caracteres" />
              </label>
              {error && <p className="form-error">{error}</p>}
              <button className="primary-button" type="submit">{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</button>
            </form>
            <p className="auth-switch">
              {mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
              <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
                {mode === 'login' ? 'Regístrate' : 'Inicia sesión'}
              </button>
            </p>
          </div>
        </section>
      </main>
    );
  }

  const completed = tasks.filter((task) => task.done).length;
  const projects = [...new Set(tasks.map((task) => task.project))];
  const navigation = [
    { label: 'Resumen', icon: 'grid' },
    { label: 'Mis tareas', icon: 'check' },
    { label: 'Proyectos', icon: 'chart' },
    { label: 'Equipo', icon: 'team' },
    { label: 'Calendario', icon: 'calendar' },
  ];
  const renderTaskList = (taskItems) => (
    <div className="task-list">
      {taskItems.length ? taskItems.map((task) => (
        <button className={`task ${task.done ? 'done' : ''}`} type="button" key={task.id} onClick={() => toggleTask(task.id)}>
          <span className="task-check">{task.done ? '✓' : ''}</span>
          <span className="task-info"><strong>{task.title}</strong><small>{task.project}</small></span>
          <span className="task-due">{task.due}</span>
        </button>
      )) : <p className="empty-state">No hay tareas en esta sección.</p>}
    </div>
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">P</span><span>pulse</span></div>
        <nav>
          {navigation.map((item) => (
            <button
              className={`nav-item ${activeView === item.label ? 'active' : ''}`}
              type="button"
              key={item.label}
              aria-current={activeView === item.label ? 'page' : undefined}
              onClick={() => setActiveView(item.label)}
            >
              <Icon name={item.icon} /><span>{item.label}</span>
              {item.label === 'Mis tareas' && <b>{tasks.length}</b>}
            </button>
          ))}
        </nav>
        <button
          className={`nav-item settings ${activeView === 'Configuración' ? 'active' : ''}`}
          type="button"
          aria-current={activeView === 'Configuración' ? 'page' : undefined}
          onClick={() => setActiveView('Configuración')}
        >
          <Icon name="settings" /><span>Configuración</span>
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="date">MIÉRCOLES, 9 DE DICIEMBRE</p>
            <h1>{activeView === 'Resumen' ? `Hola, ${session}` : activeView}</h1>
          </div>
          <div className="profile">
            <button className="avatar" type="button" aria-label="Cerrar sesión" title="Cerrar sesión" onClick={logout}>
              {session.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        {activeView === 'Resumen' && (
          <>
            <section className="metrics">
              <article><div className="metric-icon purple"><Icon name="check" /></div><div><span>Tareas totales</span><strong>{tasks.length}</strong></div></article>
              <article><div className="metric-icon green"><Icon name="chart" /></div><div><span>Completadas</span><strong>{completed}</strong></div></article>
              <article><div className="metric-icon orange"><Icon name="calendar" /></div><div><span>Pendientes</span><strong>{tasks.length - completed}</strong></div></article>
            </section>
            <section className="content-grid">
              <article className="panel tasks-panel">
                <div className="panel-heading"><h2>Tareas de hoy</h2><button type="button" onClick={addTask}>+ Nueva tarea</button></div>
                {renderTaskList(tasks)}
              </article>
              <article className="panel progress-panel">
                <h2>Progreso semanal</h2>
                <div className="progress-ring" style={{ '--progress': `${tasks.length ? (completed / tasks.length) * 360 : 0}deg` }}>
                  <div><strong>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</strong><span>completado</span></div>
                </div>
                <div className="progress-caption"><span className="dot" />{completed} de {tasks.length} tareas</div>
              </article>
            </section>
          </>
        )}

        {activeView === 'Mis tareas' && (
          <section className="panel view-panel">
            <div className="panel-heading"><h2>Todas mis tareas</h2><button type="button" onClick={addTask}>+ Nueva tarea</button></div>
            {renderTaskList(tasks)}
          </section>
        )}

        {activeView === 'Proyectos' && (
          <section className="project-grid">
            {projects.map((project) => {
              const projectTasks = tasks.filter((task) => task.project === project);
              const projectDone = projectTasks.filter((task) => task.done).length;
              return (
                <article className="panel project-card" key={project}>
                  <div className="metric-icon purple"><Icon name="chart" /></div>
                  <h2>{project}</h2>
                  <p>{projectTasks.length} tareas · {projectDone} completadas</p>
                  <div className="project-progress"><span style={{ width: `${projectTasks.length ? projectDone / projectTasks.length * 100 : 0}%` }} /></div>
                </article>
              );
            })}
          </section>
        )}

        {activeView === 'Equipo' && (
          <section className="panel view-panel">
            <h2>Mi espacio de trabajo</h2>
            <p className="settings-copy">Has iniciado sesión como <strong>{session}</strong>. Tus tareas están guardadas en este navegador.</p>
          </section>
        )}

        {activeView === 'Calendario' && (
          <section className="panel view-panel">
            <h2>Próximas tareas</h2>
            <div className="calendar-groups">
              {['Hoy', 'Mañana'].map((day) => {
                const dayTasks = tasks.filter((task) => task.due === day);
                return (
                  <div className="calendar-day" key={day}>
                    <h3>{day}</h3>
                    {dayTasks.length ? renderTaskList(dayTasks) : <p className="empty-state">No tienes tareas para {day.toLowerCase()}.</p>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeView === 'Configuración' && (
          <section className="panel view-panel settings-panel">
            <h2>Cuenta</h2>
            <p className="settings-copy">Sesión iniciada como <strong>{session}</strong></p>
            <button className="logout-button" type="button" onClick={logout}>Cerrar sesión</button>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
