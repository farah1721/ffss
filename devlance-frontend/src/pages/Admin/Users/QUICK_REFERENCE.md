# User Management - Quick Reference Card

## 🚀 Quick Start

**Access:** Navigate to `/admin/users`

**Features at a Glance:**
- 👥 View all users in a table
- 🔍 Search by name or email
- 🎯 Filter by role and status
- ➕ Add new users
- ✏️ Edit user details
- 🚫 Block/unblock users
- 🗑️ Delete users
- 📄 Pagination (10 per page)

## 🎯 Quick Actions

| Action | Icon | Location | Result |
|--------|------|----------|--------|
| Add User | ➕ | Top-right button | Opens add modal |
| Edit | ✏️ | Table row | Opens edit modal |
| Block | 🚫 | Table row | Bans user |
| Unblock | ✅ | Table row | Activates user |
| Delete | 🗑️ | Table row | Shows confirmation |

## 🔍 Search & Filter

### Search Box
- **Location:** Top of table
- **Searches:** Name and email
- **Type:** Real-time filtering

### Role Filter
- All Roles (default)
- Admin
- User
- Client
- Developer

### Status Filter
- All Status (default)
- Active
- Banned

## 📊 Table Columns

| Column | Description | Type |
|--------|-------------|------|
| ID | User ID | Number |
| Name | Full name | Text |
| Email | Email address | Text |
| Role | User role | Badge |
| Status | Account status | Badge |
| Created | Registration date | Date |
| Actions | Action buttons | Icons |

## 🎨 Badge Colors

### Roles
- 🟠 **Admin** - Orange
- 🔵 **User** - Blue
- 🟣 **Client** - Purple
- 🔷 **Developer** - Cyan

### Status
- 🟢 **Active** - Green
- ⚫ **Banned** - Gray

## 📝 Forms

### Add User Form
```
Name:     [Required]
Email:    [Required]
Password: [Required]
Role:     [Dropdown: User/Client/Developer/Admin]
```

### Edit User Form
```
Name:   [Editable]
Email:  [Editable]
Role:   [Dropdown]
Status: [Dropdown: Active/Banned]
```

## 🔢 Pagination

- **Items per page:** 10
- **Controls:** Previous, Page Numbers, Next
- **Behavior:** Resets to page 1 on filter change

## ⌨️ Keyboard Shortcuts

- **Search:** Just start typing in search box
- **Tab:** Navigate between filters
- **Enter:** Submit forms
- **Esc:** Close modals (click outside)

## 🔄 Common Workflows

### Add a New User
1. Click "➕ Add User"
2. Fill form
3. Click "Create User"

### Edit User Details
1. Click ✏️ icon
2. Modify fields
3. Click "Save Changes"

### Block a User
1. Click 🚫 icon
2. Status changes to "Banned"

### Delete a User
1. Click 🗑️ icon
2. Confirm deletion
3. User removed

### Search Users
1. Type in search box
2. Results filter instantly

### Filter by Role
1. Select role from dropdown
2. Table updates

## ⚠️ Important Notes

- **Delete is permanent** - Confirmation required
- **Search is case-insensitive** - Works with partial matches
- **Filters combine** - Search + Role + Status work together
- **Pagination auto-resets** - When filters change
- **Role changes** - Update immediately in edit modal

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Users not loading | Check console for errors |
| Search not working | Clear search and try again |
| Can't delete user | Check if you have permission |
| Modal won't close | Click outside or X button |
| Pagination missing | Less than 10 users total |

## 📱 Mobile Tips

- **Table scrolls** - Swipe horizontally
- **Filters stack** - Scroll down to see all
- **Touch-friendly** - Large tap targets
- **Modals adapt** - Full screen on small devices

## 🎯 Best Practices

1. **Search first** - Before scrolling through pages
2. **Use filters** - Narrow down results
3. **Confirm deletes** - Read warning carefully
4. **Check role** - Before changing user permissions
5. **Test search** - After adding new users

## 📊 Statistics

- **Total Users:** Shown in table
- **Filtered Results:** Updates in real-time
- **Current Page:** Highlighted in pagination
- **Items Shown:** Up to 10 per page

## 🔐 Permissions

**Required Role:** ADMIN

**Actions Available:**
- ✅ View all users
- ✅ Create users
- ✅ Edit users
- ✅ Delete users
- ✅ Change roles
- ✅ Block/unblock users

## 📞 Quick Help

**Can't find a user?**
- Use search box
- Check filters (might be filtered out)
- Check pagination (might be on another page)

**User not updating?**
- Check console for errors
- Verify form fields are filled
- Try refreshing the page

**Modal stuck?**
- Click outside modal
- Click X button
- Refresh page if needed

---

## 🎉 Summary

**Location:** `/admin/users`

**Main Features:**
- 👥 User table with 7 columns
- 🔍 Search + 2 filters
- ➕ Add user modal
- ✏️ Edit user modal
- 🗑️ Delete confirmation
- 📄 Pagination

**Files:**
- `AdminUsers.tsx` - Main component
- `AdminUsers.css` - Scoped styles

**Status:** ✅ Fully functional

---

**Need more details?** Check the full documentation files:
- `USER_MANAGEMENT_FEATURES.md` - Complete feature list
- `USER_MANAGEMENT_VISUAL_GUIDE.md` - Visual layouts
- `IMPLEMENTATION_SUMMARY.md` - Technical details
