import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogService } from '../../services/api';

const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const response = await blogService.getAll();
      setBlogs(response.data);
    } catch (error) {
      console.error('Error loading blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div className="section-title">
          <h1 className="gradient-text">Blog</h1>
          <p>Insights, tutorials, and industry news</p>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : (
          <div className="grid grid-3" style={{ marginTop: '3rem' }}>
            {blogs.length > 0 ? (
              blogs.map((blog: any) => (
                <Link key={blog.id} to={`/blog/${blog.id}`} className="card" style={{ textDecoration: 'none' }}>
                  {blog.imageUrl && (
                    <img src={blog.imageUrl} alt={blog.title} style={{ width: '100%', borderRadius: '12px', marginBottom: '1rem' }} />
                  )}
                  <h3>{blog.title}</h3>
                  <p>{blog.content.substring(0, 150)}...</p>
                  <div style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    By {blog.author} • {new Date(blog.createdAt).toLocaleDateString()}
                  </div>
                </Link>
              ))
            ) : (
              <p>No blog posts available yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
