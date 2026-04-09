import React from 'react';

const UserFilesPage: React.FC = () => {
  const files = [
    { id: 1, name: 'project-requirements.pdf', size: '2.5 MB', icon: '📄' },
    { id: 2, name: 'design-mockup.png', size: '1.8 MB', icon: '🖼️' },
    { id: 3, name: 'contract-signed.pdf', size: '890 KB', icon: '📄' },
    { id: 4, name: 'final-deliverables.zip', size: '15.2 MB', icon: '📦' },
  ];

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>📎 Files</h1>
        <button className="btn-primary">+ Upload File</button>
      </div>

      <div className="files-list">
        {files.map((file) => (
          <div key={file.id} className="file-item">
            <span className="file-icon">{file.icon}</span>
            <span className="file-name">{file.name}</span>
            <span className="file-size">{file.size}</span>
            <button className="btn-view">Download</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserFilesPage;
