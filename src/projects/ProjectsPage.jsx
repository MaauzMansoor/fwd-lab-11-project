import { useState, useEffect } from 'react';
import ProjectList from './ProjectList';
import { projectAPI } from './projectAPI';
import { Project } from './Project';

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [saving, setSaving] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      try {
        const data = await projectAPI.get(currentPage);
        if (data.length < 4) {
          setHasMore(false);
        }
        if (currentPage === 1) {
          setProjects(data);
        } else {
          setProjects((prevProjects) => [...prevProjects, ...data]);
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, [currentPage]);

  const handleMoreClick = () => {
    setCurrentPage((currentPage) => currentPage + 1);
  };

  const saveProject = async (project) => {
    setSaving(true);
    try {
      const updatedProject = await projectAPI.put(project);
      let updatedProjects = projects.map((p) => {
        return p.id === project.id ? new Project(updatedProject) : p;
      });
      setProjects(updatedProjects);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <h1>📁 Projects</h1>
      
      {saving && <span className="toast">💾 Saving project...</span>}
      
      {error && (
        <div className="row">
          <div className="card large error">
            <section>
              <p>⚠️ {error}</p>
            </section>
          </div>
        </div>
      )}
      
      <ProjectList projects={projects} onSave={saveProject} />
      
      {!loading && !error && hasMore && (
        <div className="pagination">
          <span>Page {currentPage}</span>
          <button className="button primary" onClick={handleMoreClick}>
            📥 Load More Projects
          </button>
        </div>
      )}

      {!hasMore && projects.length > 0 && (
        <div className="pagination">
          <span>✅ All {projects.length} projects loaded</span>
        </div>
      )}
      
      {loading && (
        <div className="center-page">
          <span className="spinner primary"></span>
          <p>Loading projects...</p>
        </div>
      )}
    </>
  );
}

export default ProjectsPage;
