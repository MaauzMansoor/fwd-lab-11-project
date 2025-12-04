import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="home-hero">
        <h1>🚀 Welcome to Project Pilot</h1>
        <p>
          Your ultimate project management solution. Track budgets, manage timelines, 
          and keep your projects organized with our intuitive dashboard.
        </p>
        <Link to="/projects" className="button primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          📁 View All Projects
        </Link>
      </div>

      {/* Features Section */}
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>✨ Why Choose Project Pilot?</h2>
      <div className="home-features">
        <div className="feature-card">
          <div className="icon">📊</div>
          <h3>Budget Tracking</h3>
          <p>Keep track of project budgets in real-time. Never go over budget again with our smart tracking system.</p>
        </div>

        <div className="feature-card">
          <div className="icon">✏️</div>
          <h3>Easy Editing</h3>
          <p>Edit project details with our intuitive form interface. Changes are saved instantly to the database.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🔍</div>
          <h3>Quick Search</h3>
          <p>Find any project instantly with our powerful search and pagination features.</p>
        </div>

        <div className="feature-card">
          <div className="icon">📱</div>
          <h3>Fully Responsive</h3>
          <p>Access your projects from any device. Our design works perfectly on desktop, tablet, and mobile.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🔄</div>
          <h3>Real-time Updates</h3>
          <p>All changes sync automatically with our REST API backend. No manual refresh needed.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🎨</div>
          <h3>Beautiful UI</h3>
          <p>Enjoy a modern, clean interface with smooth animations and an intuitive user experience.</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card">
          <span className="stat-number">12+</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">$500K+</span>
          <span className="stat-label">Total Budget</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">100%</span>
          <span className="stat-label">Satisfaction</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Available</span>
        </div>
      </div>

      {/* Footer Credit */}
      <footer className="app-footer">
        <p>Created with ❤️ by <strong>Muhammad Maauz Mansoor</strong></p>
        <p className="footer-sub">Full-Stack React Labs | Lab 1-22 Complete Project</p>
      </footer>
    </>
  );
}

export default HomePage;
