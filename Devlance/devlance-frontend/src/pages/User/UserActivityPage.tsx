import React from 'react';

const UserActivityPage: React.FC = () => {
  const activities = [
    { id: 1, icon: '📝', action: 'Created Project Request', description: 'You created a new project request for Mobile App.', time: 'Today at 9:30 AM' },
    { id: 2, icon: '💬', action: 'Sent Message', description: 'You sent a message to Admin.', time: 'Yesterday at 4:15 PM' },
    { id: 3, icon: '🎫', action: 'Opened Support Ticket', description: 'You opened a support ticket #101.', time: '2 days ago' },
    { id: 4, icon: '📁', action: 'Uploaded File', description: 'You uploaded project-requirements.pdf', time: '3 days ago' },
  ];

  return (
    <div className="user-page">
      <div className="page-header">
        <h1>🧾 Activity History</h1>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <span className="activity-icon">{activity.icon}</span>
            <div className="activity-content">
              <h4>{activity.action}</h4>
              <p>{activity.description}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserActivityPage;
