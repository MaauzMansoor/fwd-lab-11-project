import { Link } from 'react-router-dom';
import { Project } from './Project';
import PropTypes from 'prop-types';

function formatDescription(description) {
  return description.length > 60 ? description.substring(0, 60) + '...' : description;
}

function ProjectCard({ project, onEdit }) {
  const handleEditClick = () => {
    onEdit(project);
  };

  return (
    <div className="card">
      <img src={project.imageUrl} alt={project.name} loading="lazy" />
      <section>
        <Link to={`/projects/${project.id}`}>
          <h5>{project.name}</h5>
        </Link>
        <p>{formatDescription(project.description)}</p>
        <p className="budget">💰 ${project.budget.toLocaleString()}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <span className={`status-badge ${project.isActive ? 'active' : 'inactive'}`}>
            {project.isActive ? '✅ Active' : '❌ Inactive'}
          </span>
          <button className="button primary" onClick={handleEditClick}>
            ✏️ Edit
          </button>
        </div>
      </section>
    </div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.instanceOf(Project).isRequired,
  onEdit: PropTypes.func.isRequired
};

export default ProjectCard;
