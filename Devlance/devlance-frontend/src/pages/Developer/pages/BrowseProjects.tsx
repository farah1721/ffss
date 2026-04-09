import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userDashboardService } from '../../../services/api';
import ApplyModal from '../../../components/ApplyModal/ApplyModal';
import './BrowseProjects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  projectType: string;
  duration: string;
  status: string;
  skills: string[];
  clientName?: string;
  postedDate: string;
}

const BrowseProjects: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filters, setFilters] = useState({
    projectType: '',
    minBudget: '',
    maxBudget: '',
    skills: [] as string[],
    status: 'Open',
    postedTime: ''
  });
  const [sortBy, setSortBy] = useState('latest');
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 9;

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [projects, searchQuery, filters, sortBy]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await userDashboardService.getProjects();
      
      // Filter ONLY PENDING projects without assigned developers
      const availableProjects = response.data.filter((p: any) => 
        (p.status === 'PENDING' || p.status === 'OPEN') && !p.developerId
      );
      
      const projectsData = availableProjects.map((p: any) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        budget: p.budget || 0,
        projectType: p.projectType || 'Fixed Price',
        duration: p.duration || 'Not specified',
        status: 'Open',
        skills: p.technologies ? p.technologies.split(',').map((s: string) => s.trim()) : [],
        clientName: p.clientName || 'Anonymous',
        postedDate: p.createdAt || new Date().toISOString(),
        developerId: p.developerId
      }));
      
      setProjects(projectsData);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...projects];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Project type filter
    if (filters.projectType) {
      filtered = filtered.filter(p => p.projectType === filters.projectType);
    }

    // Budget filter
    if (filters.minBudget) {
      filtered = filtered.filter(p => p.budget >= Number(filters.minBudget));
    }
    if (filters.maxBudget) {
      filtered = filtered.filter(p => p.budget <= Number(filters.maxBudget));
    }

    // Skills filter
    if (filters.skills.length > 0) {
      filtered = filtered.filter(p =>
        filters.skills.some(skill => p.skills.includes(skill))
      );
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }

    // Posted time filter
    if (filters.postedTime) {
      const now = new Date();
      filtered = filtered.filter(p => {
        const posted = new Date(p.postedDate);
        const diffDays = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));
        
        if (filters.postedTime === '24h') return diffDays <= 1;
        if (filters.postedTime === '7d') return diffDays <= 7;
        if (filters.postedTime === '30d') return diffDays <= 30;
        return true;
      });
    }

    // Sorting
    if (sortBy === 'latest') {
      filtered.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    } else if (sortBy === 'budget') {
      filtered.sort((a, b) => b.budget - a.budget);
    }

    setFilteredProjects(filtered);
    setCurrentPage(1);
  };

  const handleApply = (project: Project) => {
    setSelectedProject(project);
    setShowApplyModal(true);
  };

  const handleViewDetails = (projectId: number) => {
    navigate(`/developer/projects/${projectId}`);
  };

  const handleSaveProject = (projectId: number) => {
    console.log('Save project:', projectId);
    // Implement save functionality
  };

  const clearFilters = () => {
    setFilters({
      projectType: '',
      minBudget: '',
      maxBudget: '',
      skills: [],
      status: 'Open',
      postedTime: ''
    });
    setSearchQuery('');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Open': return 'status-open';
      case 'In Progress': return 'status-progress';
      case 'Closed': return 'status-closed';
      default: return '';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  // Pagination
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  if (loading) {
    return (
      <div className="browse-projects">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="browse-projects">
      <div className="page-header">
        <div>
          <h1>Browse Projects</h1>
          <p className="subtitle">Find projects and start working</p>
        </div>
        <div className="header-stats">
          <span className="stat-badge">{filteredProjects.length} Projects Available</span>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        <div className="filters-grid">
          <div className="filter-group">
            <label>Project Type</label>
            <select
              value={filters.projectType}
              onChange={(e) => setFilters({ ...filters, projectType: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="Fixed Price">Fixed Price</option>
              <option value="Hourly">Hourly</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Min Budget</label>
            <input
              type="number"
              placeholder="$0"
              value={filters.minBudget}
              onChange={(e) => setFilters({ ...filters, minBudget: e.target.value })}
            />
          </div>

          <div className="filter-group">
            <label>Max Budget</label>
            <input
              type="number"
              placeholder="$10000"
              value={filters.maxBudget}
              onChange={(e) => setFilters({ ...filters, maxBudget: e.target.value })}
            />
          </div>

          <div className="filter-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Posted Time</label>
            <select
              value={filters.postedTime}
              onChange={(e) => setFilters({ ...filters, postedTime: e.target.value })}
            >
              <option value="">All Time</option>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="latest">Latest</option>
              <option value="budget">Highest Budget</option>
            </select>
          </div>
        </div>

        <div className="filter-actions">
          <button className="btn-clear" onClick={clearFilters}>Clear Filters</button>
        </div>
      </div>

      {currentProjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No projects found</h3>
          <p>Try adjusting your filters or search query</p>
          <button className="btn-primary" onClick={clearFilters}>Clear Filters</button>
        </div>
      ) : (
        <>
          <div className="projects-grid">
            {currentProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="card-header">
                  <div>
                    <h3>{project.title}</h3>
                    <span className={`status-badge ${getStatusClass(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  <button
                    className="save-btn"
                    onClick={() => handleSaveProject(project.id)}
                    title="Save project"
                  >
                    🔖
                  </button>
                </div>

                <p className="project-description">
                  {project.description.length > 150
                    ? `${project.description.substring(0, 150)}...`
                    : project.description}
                </p>

                {project.skills.length > 0 && (
                  <div className="skills-tags">
                    {project.skills.slice(0, 5).map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                    {project.skills.length > 5 && (
                      <span className="skill-tag">+{project.skills.length - 5}</span>
                    )}
                  </div>
                )}

                <div className="project-details">
                  <div className="detail-item">
                    <span className="detail-icon">💰</span>
                    <span>${project.budget.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏱</span>
                    <span>{project.duration}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span>{formatDate(project.postedDate)}</span>
                  </div>
                </div>

                {project.clientName && (
                  <div className="client-info">
                    <span className="client-icon">👤</span>
                    <span>{project.clientName}</span>
                  </div>
                )}

                <div className="card-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => handleViewDetails(project.id)}
                  >
                    View Details
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => handleApply(project)}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-number ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                className="page-btn"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {showApplyModal && selectedProject && (
        <ApplyModal
          projectId={selectedProject.id}
          projectTitle={selectedProject.title}
          onClose={() => setShowApplyModal(false)}
          onSuccess={() => {
            setShowApplyModal(false);
            navigate('/developer/applications');
          }}
        />
      )}
    </div>
  );
};

export default BrowseProjects;
