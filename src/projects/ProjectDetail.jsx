import PropTypes from 'prop-types';
import { Project } from './Project';

function ProjectDetail({ project }) {
  return (
    <div className="row">
      <div className="col-sm-12 col-md-8 col-lg-6">
        <div className="project-detail">
          <img src={project.imageUrl} alt={project.name} />
          <div className="content">
            <h2>{project.name}</h2>
            <p style={{ fontSize: '1.1rem', color: '#4a5568', lineHeight: '1.8' }}>
              {project.description}
            </p>
            
            <div className="info-grid">
              <div className="info-item">
                <label>💰 Budget</label>
                <span style={{ color: '#48bb78' }}>${project.budget.toLocaleString()}</span>
              </div>
              
              <div className="info-item">
                <label>📅 Contract Signed</label>
                <span>{project.contractSignedOn.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              
              <div className="info-item">
                <label>📋 Contract Type</label>
                <span>Type {project.contractTypeId}</span>
              </div>
              
              <div className="info-item">
                <label>📊 Status</label>
                <span className={`status-badge ${project.isActive ? 'active' : 'inactive'}`}>
                  {project.isActive ? '✅ Active' : '❌ Inactive'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

ProjectDetail.propTypes = {
  project: PropTypes.instanceOf(Project).isRequired
};

export default ProjectDetail;
