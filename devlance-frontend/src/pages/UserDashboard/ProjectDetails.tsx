import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { userDashboardService } from '../../services/api';
import './ProjectDetails.css';

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<any>(null);
  const [files, setFiles] = useState<any[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) loadProjectDetails();
  }, [id]);

  const loadProjectDetails = async () => {
    try {
      const [projectRes, filesRes, commentsRes] = await Promise.all([
        userDashboardService.getProjectById(Number(id)),
        userDashboardService.getProjectFiles(Number(id)),
        userDashboardService.getProjectComments(Number(id)),
      ]);
      
      setProject(projectRes.data);
      setFiles(filesRes.data);
      setComments(commentsRes.data);
    } catch (error) {
      console.error('Error loading project details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    try {
      await userDashboardService.addComment(Number(id), newComment);
      setNewComment('');
      loadProjectDetails();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleFileUpload = async () => {
    const fileName = prompt('Enter file name:');
    const fileUrl = prompt('Enter file URL:');
    
    if (fileName && fileUrl) {
      try {
        await userDashboardService.uploadFile(Number(id), {
          fileName,
          fileUrl,
          fileType: 'document',
          fileSize: 0
        });
        loadProjectDetails();
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  };

  const handleDeleteFile = async (fileId: number) => {
    if (window.confirm('Delete this file?')) {
      try {
        await userDashboardService.deleteFile(fileId);
        loadProjectDetails();
      } catch (error) {
        console.error('Error deleting file:', error);
      }
    }
  };

  if (loading) return <div className="loading">Loading project...</div>;
  if (!project) return <div className="loading">Project not found</div>;

  return (
    <div className="project-details">
      <div className="details-header">
        {project.imageUrl && (
          <div className="details-image" style={{ backgroundImage: `url(${project.imageUrl})` }} />
        )}
        
        <div className="details-info">
          <div className="title-row">
            <h1>{project.title}</h1>
            <span className={`status-badge ${project.status.toLowerCase()}`}>
              {project.status}
            </span>
          </div>
          
          <p className="description">{project.description}</p>
          
          {project.technologies && (
            <div className="tech-tags">
              {project.technologies.split(',').map((tech: string, i: number) => (
                <span key={i} className="tech-tag">{tech.trim()}</span>
              ))}
            </div>
          )}
          
          <div className="project-links">
            {project.projectUrl && (
              <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="link-btn">
                🔗 Live URL
              </a>
            )}
            {project.budget && (
              <span className="budget">💰 Budget: ${project.budget}</span>
            )}
          </div>
        </div>
      </div>

      <div className="details-sections">
        <div className="section files-section">
          <div className="section-header">
            <h2>📎 Files</h2>
            <button className="btn-add" onClick={handleFileUpload}>+ Upload</button>
          </div>
          
          {files.length === 0 ? (
            <p className="empty-text">No files uploaded</p>
          ) : (
            <div className="files-list">
              {files.map((file) => (
                <div key={file.id} className="file-item">
                  <div className="file-info">
                    <span className="file-icon">📄</span>
                    <div>
                      <div className="file-name">{file.fileName}</div>
                      <div className="file-date">
                        {new Date(file.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="file-actions">
                    <a href={file.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-download">
                      ⬇️
                    </a>
                    <button onClick={() => handleDeleteFile(file.id)} className="btn-delete">
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="section comments-section">
          <h2>💬 Comments</h2>
          
          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
            />
            <button type="submit" className="btn-submit">Post Comment</button>
          </form>

          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="empty-text">No comments yet</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-avatar">👤</div>
                  <div className="comment-content">
                    <div className="comment-header">
                      <strong>{comment.username}</strong>
                      <span className="comment-time">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p>{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
