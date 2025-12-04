import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectAPI } from './projectAPI';
import ProjectDetail from './ProjectDetail';

function ProjectPage() {
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState(null);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    async function loadProject() {
      setLoading(true);
      try {
        const data = await projectAPI.find(id);
        setProject(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  return (
    <>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/projects" className="button secondary">
          ← Back to Projects
        </Link>
      </div>
      
      <h1>📋 Project Details</h1>
      
      {loading && (
        <div className="center-page">
          <span className="spinner primary"></span>
          <p>Loading project details...</p>
        </div>
      )}
      
      {error && (
        <div className="row">
          <div className="card large error">
            <section>
              <p>⚠️ {error}</p>
            </section>
          </div>
        </div>
      )}
      
      {project && <ProjectDetail project={project} />}
    </>
  );
}

export default ProjectPage;
