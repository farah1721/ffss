# 🚀 USER DASHBOARD - QUICK REFERENCE

## ⚡ QUICK START

```bash
# 1. Start Backend
cd Devlance/devlance-backend
mvn spring-boot:run

# 2. Start Frontend
cd Devlance/devlance-frontend
npm start

# 3. Access User Dashboard
http://localhost:3000/user/dashboard
```

---

## 📁 FILE LOCATIONS

### Core Files
```
src/pages/User/
├── UserLayout.tsx          # Main layout wrapper
├── UserLayout.css          # Layout styles
├── LayoutContext.tsx       # State management
├── Navbar.tsx              # Top navigation
├── Sidebar.tsx             # Side navigation
├── UserPages.tsx           # Page content components
└── UserPages.css           # Page styles
```

### Individual Pages
```
src/pages/User/
├── UserDashboard.tsx       # Dashboard home
├── UserProjects.tsx        # My Projects
├── UserSavedProjects.tsx   # Saved Projects
├── UserProgress.tsx        # Progress Tracking
├── UserProjectDetails.tsx  # Project Details
├── UserFiles.tsx           # Files Management
├── UserMessages.tsx        # Messages/Chat
├── UserNotifications.tsx   # Notifications
├── UserActivity.tsx        # Activity History
├── UserProfile.tsx         # User Profile
└── UserSettings.tsx        # Settings
```

---

## 🧭 ROUTES

| Route | Component | Description |
|-------|-----------|-------------|
| `/user/dashboard` | UserDashboard | Main dashboard |
| `/user/projects` | UserProjects | Project list |
| `/user/projects/:id` | UserProjectDetails | Project details |
| `/user/saved` | UserSavedProjects | Saved projects |
| `/user/progress` | UserProgress | Progress tracking |
| `/user/files` | UserFiles | File management |
| `/user/messages` | UserMessages | Chat interface |
| `/user/notifications` | UserNotifications | Notifications |
| `/user/activity` | UserActivity | Activity log |
| `/user/profile` | UserProfile | User profile |
| `/user/settings` | UserSettings | Settings |

---

## 🎨 LAYOUT STRUCTURE

```jsx
<UserLayout>
  {/* Automatically includes Sidebar + Navbar */}
  <YourPageContent />
</UserLayout>
```

### Example Page
```tsx
import React from 'react';

const MyPage: React.FC = () => {
  return (
    <div className="user-page">
      <div className="page-header">
        <h1>Page Title</h1>
        <button className="btn-primary">Action</button>
      </div>

      <div className="content-section">
        {/* Your content */}
      </div>
    </div>
  );
};

export default MyPage;
```

---

## 🎯 KEY COMPONENTS

### Stats Card
```jsx
<div className="stat-card-modern purple">
  <div className="stat-header">
    <span className="stat-icon-modern">📊</span>
    <span className="stat-trend up">↑ 12%</span>
  </div>
  <h3>12</h3>
  <p>Total Projects</p>
  <div className="stat-footer">View all →</div>
</div>
```

### Project Card
```jsx
<div className="project-card">
  <h3>Project Name</h3>
  <div className="project-status">
    <span className="status-badge active">Active</span>
  </div>
  <div className="progress-section">
    <div className="progress-header">
      <span>Progress</span>
      <span>70%</span>
    </div>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: '70%' }}></div>
    </div>
  </div>
  <button className="btn-view">View Details</button>
</div>
```

### Progress Bar
```jsx
<div className="progress-bar-modern">
  <div 
    className="progress-fill-modern" 
    style={{ width: '70%' }}
  ></div>
</div>
```

---

## 🎨 CSS CLASSES

### Layout
- `.user-layout` - Main layout container
- `.user-sidebar` - Sidebar container
- `.user-main` - Main content area
- `.user-navbar` - Top navbar
- `.user-content` - Content wrapper

### Components
- `.stat-card-modern` - Modern stat card
- `.project-card` - Project card
- `.dashboard-card` - Dashboard section card
- `.user-page` - Page wrapper

### Status Badges
- `.status-badge.active` - Active status (blue)
- `.status-badge.completed` - Completed status (green)
- `.status-badge.pending` - Pending status (yellow)

### Buttons
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary button
- `.btn-view` - View/details button

---

## 🔧 CONTEXT API

### Using Layout Context
```tsx
import { useLayout } from './LayoutContext';

const MyComponent = () => {
  const { 
    sidebarCollapsed, 
    toggleSidebar, 
    currentUser 
  } = useLayout();

  return (
    <div>
      <p>User: {currentUser.name}</p>
      <button onClick={toggleSidebar}>Toggle</button>
    </div>
  );
};
```

---

## 📊 MOCK DATA STRUCTURE

### User
```typescript
{
  id: number;
  name: string;
  email: string;
  avatar: string;
}
```

### Project
```typescript
{
  id: number;
  title: string;
  status: 'Active' | 'Completed' | 'Pending';
  progress: number;
}
```

### Task
```typescript
{
  id: number;
  text: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}
```

---

## 🎨 COLOR VARIABLES

```css
/* Primary Colors */
--purple-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--blue-gradient: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
--green-gradient: linear-gradient(135deg, #10b981 0%, #059669 100%);

/* Status Colors */
--active-bg: #dbeafe;
--active-text: #1e40af;
--completed-bg: #d1fae5;
--completed-text: #065f46;
--pending-bg: #fef3c7;
--pending-text: #92400e;

/* Neutral Colors */
--bg-primary: #f5f7fa;
--bg-card: #ffffff;
--border: #e2e8f0;
--text-primary: #1e293b;
--text-muted: #64748b;
```

---

## 📱 RESPONSIVE BREAKPOINTS

```css
/* Desktop */
@media (min-width: 1024px) {
  /* Full sidebar, multi-column grids */
}

/* Tablet */
@media (max-width: 1024px) {
  /* Collapsed sidebar, 2-column grids */
}

/* Mobile */
@media (max-width: 768px) {
  /* Hidden sidebar, single column */
}
```

---

## 🔗 NAVIGATION

### Programmatic Navigation
```tsx
import { useNavigate } from 'react-router-dom';

const MyComponent = () => {
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate('/user/projects');
  };

  return <button onClick={goToProjects}>Go to Projects</button>;
};
```

### Link Navigation
```tsx
import { Link } from 'react-router-dom';

<Link to="/user/projects">My Projects</Link>
```

---

## ✅ CHECKLIST FOR NEW PAGES

- [ ] Create page component in `src/pages/User/`
- [ ] Import and use proper layout structure
- [ ] Add route in `App.tsx`
- [ ] Add menu item in `Sidebar.tsx` (if needed)
- [ ] Use consistent CSS classes
- [ ] Add responsive styles
- [ ] Test on all screen sizes
- [ ] Add loading states
- [ ] Add error handling

---

## 🐛 COMMON ISSUES

### Sidebar not showing
- Check if `UserLayout` is wrapping the page
- Verify CSS imports

### Routes not working
- Check `App.tsx` route configuration
- Verify lazy imports

### Styles not applying
- Import CSS files in correct order
- Check class name spelling

### Layout overlap
- Verify fixed positioning
- Check z-index values

---

## 🚀 PERFORMANCE TIPS

1. **Lazy Loading** - All routes use lazy loading
2. **Code Splitting** - Components split by route
3. **CSS Optimization** - Minimal CSS, no duplicates
4. **Image Optimization** - Use emojis instead of images
5. **Memoization** - Use React.memo for heavy components

---

## 📚 RESOURCES

### Documentation
- `USER_DASHBOARD_TRANSFORMATION_COMPLETE.md` - Full documentation
- `USER_DASHBOARD_VISUAL_GUIDE.md` - Visual layouts
- `README.md` - Project overview

### Key Technologies
- React 18
- TypeScript
- React Router v6
- CSS3

---

## 🎉 QUICK TIPS

1. **Always use UserLayout** for consistent structure
2. **Follow naming conventions** - `UserXxxPage` for content
3. **Use provided CSS classes** - Don't create new ones
4. **Keep mock data** until backend is ready
5. **Test responsive** on all screen sizes
6. **Add loading states** for better UX
7. **Use TypeScript types** for type safety

---

**✅ Everything is ready to use!**

Start building features and connect to backend when ready.
