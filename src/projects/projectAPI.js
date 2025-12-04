import { Project } from './Project';
import { projectsData } from './projectData';

// Local storage key for persisting project changes
const STORAGE_KEY = 'projectpilot_projects';

// Initialize projects from localStorage or use default data
function getStoredProjects() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with default data
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projectsData));
  return projectsData;
}

// Save projects to localStorage
function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function convertToProjectModels(data) {
  let projects = data.map(convertToProjectModel);
  return projects;
}

function convertToProjectModel(item) {
  return new Project(item);
}

// Simulate API delay for realistic UX
function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const projectAPI = {
  async get(page = 1, limit = 4) {
    await delay();
    const projects = getStoredProjects();
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedProjects = projects.slice(start, end);
    return convertToProjectModels(paginatedProjects);
  },

  async find(id) {
    await delay();
    const projects = getStoredProjects();
    const project = projects.find(p => p.id === parseInt(id));
    if (!project) {
      throw new Error('Project not found.');
    }
    return convertToProjectModel(project);
  },

  async put(project) {
    await delay();
    const projects = getStoredProjects();
    const index = projects.findIndex(p => p.id === project.id);
    if (index === -1) {
      throw new Error('Project not found.');
    }
    // Update the project
    projects[index] = { ...projects[index], ...project };
    saveProjects(projects);
    return convertToProjectModel(projects[index]);
  },
};

export { projectAPI };
