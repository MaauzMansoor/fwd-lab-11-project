import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import ProjectsPage from './projects/ProjectsPage';
import ProjectPage from './projects/ProjectPage';
import HomePage from './home/HomePage';

function App() {
  return (
    <Router>
      <header className="sticky">
        <span className="logo">
          <img src="/assets/logo-3.svg" alt="Project Pilot Logo" width="49" height="99" />
        </span>
        <NavLink to="/" className={({ isActive }) => `button ${isActive ? 'active' : ''}`}>
          <span className="icon-home">🏠</span>
          Home
        </NavLink>
        <NavLink to="/projects" className={({ isActive }) => `button ${isActive ? 'active' : ''}`}>
          📁 Projects
        </NavLink>
      </header>
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
