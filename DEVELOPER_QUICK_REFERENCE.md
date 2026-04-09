# Admin Layout - Developer Quick Reference

## 🚀 Quick Start

### Adding a New Admin Page

1. **Create your page component** (no wrapper div needed):
```tsx
// ✅ CORRECT
const MyNewPage: React.FC = () => {
  return (
    <>
      <div className="admin-topbar">
        <h1>My New Page</h1>
      </div>
      
      <div className="data-table-container">
        {/* Your content */}
      </div>
    </>
  );
};

// ❌ WRONG - Don't add wrapper div
const MyNewPage: React.FC = () => {
  return (
    <div> {/* ❌ Don't do this */}
      <div className="admin-topbar">
        <h1>My New Page</h1>
      </div>
    </div>
  );
};
```

2. **Add route in App.tsx**:
```tsx
<Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
  <Route path="my-new-page" element={<MyNewPage />} />
</Route>
```

3. **Use shared component styles from Admin.css**:
```tsx
// Available classes:
.admin-topbar          // Page header
.analytics-grid        // Stats cards grid
.charts-grid          // Charts grid
.data-table-container // Table wrapper
.badge                // Status badges
.btn                  // Buttons
.modal-*              // Modal dialogs
```

## 📋 CSS File Rules

### ✅ DO

**AdminLayout.css** - Layout structure ONLY
- Navbar positioning
- Sidebar positioning
- Content area sizing
- Responsive breakpoints

**Admin.css** - Shared component styles
- Page headers (.admin-topbar)
- Grids (.analytics-grid, .charts-grid)
- Tables (.data-table-container)
- Badges, buttons, modals

**YourPage.css** - Page-specific styles
- Custom components for your page
- Page-specific colors/spacing
- Special layouts for your page only

### ❌ DON'T

**Never add these to page CSS:**
```css
/* ❌ DON'T override layout */
.admin-main {
  width: 100% !important;
  margin-left: 0;
}

/* ❌ DON'T add positioning */
.my-component {
  position: fixed;
  top: 0;
  left: 0;
}

/* ❌ DON'T force widths */
.my-section {
  width: 100vw !important;
  max-width: none !important;
}
```

## 🎨 Component Structure

### Page Header
```tsx
<div className="admin-topbar">
  <h1>Page Title</h1>
  <div className="admin-actions">
    <button className="btn btn-primary">Add New</button>
  </div>
</div>
```

### Stats Cards
```tsx
<div className="analytics-grid">
  <div className="analytics-card">
    <div className="analytics-card-header">
      <div>
        <div className="analytics-card-value">123</div>
        <div className="analytics-card-label">Total Users</div>
      </div>
      <div className="analytics-card-icon">👥</div>
    </div>
  </div>
</div>
```

### Data Table
```tsx
<div className="data-table-container">
  <div className="data-table-header">
    <h3>Table Title</h3>
  </div>
  
  <table className="data-table">
    <thead>
      <tr>
        <th>Column 1</th>
        <th>Column 2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Data 1</td>
        <td>Data 2</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Badges
```tsx
<span className="badge badge-new">New</span>
<span className="badge badge-read">Read</span>
<span className="badge badge-user">User</span>
<span className="badge badge-admin">Admin</span>
```

### Buttons
```tsx
<button className="btn btn-primary">Primary Action</button>
<button className="btn-icon btn-edit">✏️</button>
<button className="btn-icon btn-delete">🗑️</button>
```

### Loading State
```tsx
<div className="loading-spinner">
  <div className="spinner"></div>
</div>
```

## 🔧 Common Tasks

### Change Sidebar Width
```css
/* AdminLayout.css */
.admin-sidebar-wrapper {
  width: 280px; /* Change from 260px */
}

.admin-content {
  margin-left: 280px; /* Match sidebar width */
  width: calc(100% - 280px); /* Update calculation */
}
```

### Change Content Padding
```css
/* AdminLayout.css */
.admin-main {
  padding: 3rem; /* Change from 2rem */
}

/* Responsive */
@media (max-width: 1024px) {
  .admin-main {
    padding: 1.5rem; /* Adjust mobile padding */
  }
}
```

### Add Custom Grid
```css
/* YourPage.css */
.my-custom-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
```

## 🐛 Troubleshooting

### Layout breaks after navigation
**Problem:** Content shifts or alignment changes when navigating between pages.

**Solution:** Check if your page has a wrapper div. Remove it:
```tsx
// ❌ WRONG
return <div><YourContent /></div>;

// ✅ CORRECT
return <><YourContent /></>;
```

### Content too narrow
**Problem:** Content doesn't span full width.

**Solution:** Don't add width constraints in your page CSS. The layout handles it.

### Horizontal scrolling
**Problem:** Page scrolls horizontally.

**Solution:** Check for elements with fixed widths or `width: 100vw`. Use percentages instead.

### Navbar not full width
**Problem:** Navbar has gaps on sides.

**Solution:** Don't modify AdminLayout.css or AdminNavbar.css. They're already configured correctly.

### Sidebar overlaps content
**Problem:** Sidebar covers content area.

**Solution:** Check z-index values. Sidebar should be 100, navbar 1000, modals 2000.

## 📱 Responsive Guidelines

### Desktop (> 1024px)
- Sidebar visible (260px)
- Content area calculated (calc(100% - 260px))
- Full padding (2rem)

### Tablet (768px - 1024px)
- Sidebar hidden (translateX(-100%))
- Content full width (100%)
- Medium padding (1rem)

### Mobile (< 768px)
- Sidebar hidden
- Content full width
- Small padding (0.75rem)
- Mobile menu toggle visible

## ✅ Best Practices

1. **Never add wrapper divs** - Return fragments `<>` instead
2. **Use shared styles** - Don't duplicate styles from Admin.css
3. **Don't override layout** - Let AdminLayout.css handle positioning
4. **Keep it simple** - Use existing components when possible
5. **Test navigation** - Verify layout stays stable when switching pages
6. **Check responsive** - Test on mobile/tablet sizes

## 🎯 Quick Checklist for New Pages

- [ ] No wrapper div (use `<>` fragment)
- [ ] Uses .admin-topbar for header
- [ ] Uses shared classes from Admin.css
- [ ] No layout overrides in page CSS
- [ ] No width: 100% or max-width declarations
- [ ] Tested navigation (layout stays stable)
- [ ] Tested responsive (mobile/tablet)
- [ ] No horizontal scrolling

## 📚 File Reference

| File | Purpose | Modify? |
|------|---------|---------|
| AdminLayout.css | Layout structure | Only for global layout changes |
| AdminLayout.tsx | Layout component | Only for structure changes |
| Admin.css | Shared components | Add new shared styles here |
| AdminNavbar.css | Navbar styles | Rarely (already configured) |
| YourPage.css | Page-specific | Yes, for your page only |
| YourPage.tsx | Page component | Yes, your page content |

## 🆘 Need Help?

1. Check LAYOUT_VISUAL_GUIDE.md for diagrams
2. Check COMPLETE_FIX_SUMMARY.md for detailed explanation
3. Look at existing pages (Dashboard, Users, Projects) as examples
4. Follow the structure, don't fight it

---

**Remember:** The layout system is designed to work automatically. Don't override it unless absolutely necessary!
