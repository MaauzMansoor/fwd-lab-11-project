import { useState } from 'react';
import PropTypes from 'prop-types';
import { Project } from './Project';

function ProjectForm({ project, onSave, onCancel }) {
  const [editedProject, setEditedProject] = useState(project);
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    budget: ''
  });

  function validate(project) {
    let errors = { name: '', description: '', budget: '' };
    
    if (project.name.length === 0) {
      errors.name = 'Name is required';
    }
    if (project.name.length > 0 && project.name.length < 3) {
      errors.name = 'Name needs to be at least 3 characters.';
    }
    if (project.description.length === 0) {
      errors.description = 'Description is required';
    }
    if (project.budget === 0) {
      errors.budget = 'Budget must be more than $0.';
    }
    
    return errors;
  }

  function isValid() {
    return (
      errors.name.length === 0 &&
      errors.description.length === 0 &&
      errors.budget.length === 0
    );
  }

  const handleChange = (event) => {
    const { type, name, value, checked } = event.target;
    let updatedValue = type === 'checkbox' ? checked : value;
    
    if (type === 'number') {
      updatedValue = Number(updatedValue);
    }

    const change = {
      [name]: updatedValue,
    };

    let updatedProject;
    setEditedProject((p) => {
      updatedProject = new Project({ ...p, ...change });
      return updatedProject;
    });
    setErrors(() => validate(updatedProject));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid()) return;
    onSave(editedProject);
  };

  return (
    <form className="input-group vertical" onSubmit={handleSubmit}>
      <h4 style={{ margin: '0 0 1rem 0', color: '#667eea' }}>✏️ Edit Project</h4>
      
      <label htmlFor="name">📝 Project Name</label>
      <input 
        type="text" 
        name="name" 
        placeholder="Enter project name" 
        value={editedProject.name}
        onChange={handleChange}
      />
      {errors.name.length > 0 && (
        <div className="error">
          <p>⚠️ {errors.name}</p>
        </div>
      )}
      
      <label htmlFor="description">📄 Project Description</label>
      <textarea 
        name="description" 
        placeholder="Enter project description" 
        value={editedProject.description}
        onChange={handleChange}
      />
      {errors.description.length > 0 && (
        <div className="error">
          <p>⚠️ {errors.description}</p>
        </div>
      )}
      
      <label htmlFor="budget">💰 Project Budget ($)</label>
      <input 
        type="number" 
        name="budget" 
        placeholder="Enter budget amount" 
        value={editedProject.budget}
        onChange={handleChange}
      />
      {errors.budget.length > 0 && (
        <div className="error">
          <p>⚠️ {errors.budget}</p>
        </div>
      )}
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '1rem 0' }}>
        <input 
          type="checkbox" 
          name="isActive" 
          id="isActive"
          checked={editedProject.isActive}
          onChange={handleChange}
        />
        <label htmlFor="isActive" style={{ margin: 0 }}>
          {editedProject.isActive ? '✅ Active Project' : '❌ Inactive Project'}
        </label>
      </div>
      
      <div className="form-buttons">
        <button className="button primary" type="submit">
          💾 Save Changes
        </button>
        <button type="button" className="button secondary" onClick={onCancel}>
          ❌ Cancel
        </button>
      </div>
    </form>
  );
}

ProjectForm.propTypes = {
  project: PropTypes.instanceOf(Project),
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

export default ProjectForm;
