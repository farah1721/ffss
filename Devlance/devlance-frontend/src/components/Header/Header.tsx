import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { blogService, projectService } from '../../services/api';
import { SearchResult } from '../../types';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const performSearch = useCallback(async () => {
    try {
      const results: SearchResult[] = [];
      
      const [blogs, projects] = await Promise.all([
        blogService.getAll(),
        projectService.getAll()
      ]);

      const query = searchQuery.toLowerCase();

      blogs.data.forEach((blog: any) => {
        if (blog.title.toLowerCase().includes(query) || 
            blog.content.toLowerCase().includes(query)) {
          results.push({
            type: 'blog',
            id: blog.id,
            title: blog.title,
            description: blog.content.substring(0, 100) + '...',
            url: `/blog/${blog.id}`
          });
        }
      });

      projects.data.forEach((project: any) => {
        if (project.title.toLowerCase().includes(query) || 
            project.description.toLowerCase().includes(query)) {
          results.push({
            type: 'project',
            id: project.id,
            title: project.title,
            description: project.description.substring(0, 100) + '...',
            url: `/portfolio/${project.id}`
          });
        }
      });

      const services = [
        { id: 'web-dev', title: 'Web Development', description: 'Custom web applications' },
        { id: 'mobile-dev', title: 'Mobile Development', description: 'iOS and Android apps' },
        { id: 'cloud', title: 'Cloud Solutions', description: 'AWS, Azure, GCP' },
        { id: 'devops', title: 'DevOps', description: 'CI/CD and automation' }
      ];

      services.forEach(service => {
        if (service.title.toLowerCase().includes(query) || 
            service.description.toLowerCase().includes(query)) {
          results.push({
            type: 'service',
            id: service.id,
            title: service.title,
            description: service.description,
            url: `/services#${service.id}`
          });
        }
      });

      setSearchResults(results);
      setShowResults(true);
    } catch (error) {
      console.error('Search error:', error);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      performSearch();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, performSearch]);

  const handleResultClick = (url: string) => {
    navigate(url);
    setSearchQuery('');
    setShowResults(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          {/* Left Section: Logo + Brand + Navigation */}
          <div className="header-left">
            <Link to="/" className="logo">
              <img src="/images/devlance-logo.png" alt="Devlance Logo" className="logo-image" />
              <span className="logo-text gradient-text">Devlance</span>
            </Link>

            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link to="/portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link>
              <Link to="/pricing" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
              <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </nav>
          </div>

          {/* Right Section: Search + Auth */}
          <div className="header-right">
            <div className="search-container" ref={searchRef}>
              <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery.length > 2 && setShowResults(true)}
                  className="search-input"
                />
              </div>
              
              {showResults && searchResults.length > 0 && (
                <div className="search-results">
                  {searchResults.map((result, index) => (
                    <div
                      key={`${result.type}-${result.id}-${index}`}
                      className="search-result-item"
                      onClick={() => handleResultClick(result.url)}
                    >
                      <span className={`result-type ${result.type}`}>
                        {result.type}
                      </span>
                      <div className="result-content">
                        <h4>{result.title}</h4>
                        <p>{result.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
