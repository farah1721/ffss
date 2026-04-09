import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { blogService } from '../../services/api';

const BlogPost: React.FC = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadBlog(parseInt(id));
    }
  }, [id]);

  const loadBlog = async (blogId: number) => {
    try {
      const response = await blogService.getById(blogId);
      setBlog(response.data);
    } catch (error) {
      console.error('Error loading blog:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!blog) {
    return <div className="container" style={{ padding: '5rem 0' }}><p>Blog post not found.</p></div>;
  }

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <article>
          {blog.imageUrl && (
            <img src={blog.imageUrl} alt={blog.title} style={{ width: '100%', borderRadius: '16px', marginBottom: '2rem' }} />
          )}
          <h1 className="gradient-text">{blog.title}</h1>
          <div style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            By {blog.author} • {new Date(blog.createdAt).toLocaleDateString()}
          </div>
          <div style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            {blog.content}
          </div>
          {blog.tags && (
            <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {blog.tags.split(',').map((tag: string, i: number) => (
                <span key={i} className="tech-tag">{tag.trim()}</span>
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default BlogPost;
