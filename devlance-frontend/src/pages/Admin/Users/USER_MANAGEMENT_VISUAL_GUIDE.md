# User Management Page - Visual Guide

## 📐 Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│  Users Management                          [➕ Add User]     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────┐   │
│  │ 🔍 Search by name or email...                        │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │ All Roles ▼  │  │ All Status ▼ │                        │
│  └──────────────┘  └──────────────┘                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ID │ Name      │ Email         │ Role  │ Status │ Created  │
├────┼───────────┼───────────────┼───────┼────────┼──────────┤
│ 1  │ John Doe  │ john@mail.com │ ADMIN │ Active │ 1/1/2024 │
│ 2  │ Jane Doe  │ jane@mail.com │ USER  │ Active │ 1/2/2024 │
│ 3  │ Bob Smith │ bob@mail.com  │ CLIENT│ Banned │ 1/3/2024 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│         [← Previous]  [1] [2] [3] [4]  [Next →]            │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Component Breakdown

### 1. Page Header
```
┌─────────────────────────────────────────────────────┐
│  Users Management              [➕ Add User]         │
└─────────────────────────────────────────────────────┘
     ↑                                  ↑
   Title                          Action Button
```

### 2. Filters Section
```
┌─────────────────────────────────────────────────────┐
│  Search Box (with icon)                             │
│  ┌──────────────────────────────────────────────┐   │
│  │ 🔍 Search by name or email...                │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  Role Filter          Status Filter                 │
│  ┌──────────────┐    ┌──────────────┐              │
│  │ All Roles ▼  │    │ All Status ▼ │              │
│  └──────────────┘    └──────────────┘              │
└─────────────────────────────────────────────────────┘
```

### 3. Users Table
```
┌──────────────────────────────────────────────────────────┐
│ ID │ Name │ Email │ Role │ Status │ Created │ Actions   │
├────┼──────┼───────┼──────┼────────┼─────────┼───────────┤
│ 1  │ John │ john@ │ ADMIN│ Active │ 1/1/24  │ ✏️ 🚫 🗑️ │
│    │ Doe  │ mail  │      │        │         │           │
└──────────────────────────────────────────────────────────┘
                                              ↑
                                         Action Icons
                                         ✏️ = Edit
                                         🚫 = Block
                                         🗑️ = Delete
```

### 4. Role Badges
```
┌─────────┐  ┌──────┐  ┌────────┐  ┌───────────┐
│  ADMIN  │  │ USER │  │ CLIENT │  │ DEVELOPER │
└─────────┘  └──────┘  └────────┘  └───────────┘
  Orange      Blue      Purple        Cyan
```

### 5. Status Badges
```
┌────────┐  ┌────────┐
│ Active │  │ Banned │
└────────┘  └────────┘
  Green       Gray
```

### 6. Pagination
```
┌─────────────────────────────────────────────────────┐
│  [← Previous]  [1] [2] [3] [4] [5]  [Next →]       │
└─────────────────────────────────────────────────────┘
                    ↑
              Active page (red)
```

## 🔲 Modal Layouts

### Edit User Modal
```
┌─────────────────────────────────────┐
│  Edit User                      [✕] │
├─────────────────────────────────────┤
│                                     │
│  Name                               │
│  ┌───────────────────────────────┐ │
│  │ John Doe                      │ │
│  └───────────────────────────────┘ │
│                                     │
│  Email                              │
│  ┌───────────────────────────────┐ │
│  │ john@mail.com                 │ │
│  └───────────────────────────────┘ │
│                                     │
│  Role                               │
│  ┌───────────────────────────────┐ │
│  │ ADMIN ▼                       │ │
│  └───────────────────────────────┘ │
│                                     │
│  Status                             │
│  ┌───────────────────────────────┐ │
│  │ Active ▼                      │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │      Save Changes             │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Add User Modal
```
┌─────────────────────────────────────┐
│  Add New User                   [✕] │
├─────────────────────────────────────┤
│                                     │
│  Name                               │
│  ┌───────────────────────────────┐ │
│  │ Enter full name               │ │
│  └───────────────────────────────┘ │
│                                     │
│  Email                              │
│  ┌───────────────────────────────┐ │
│  │ Enter email address           │ │
│  └───────────────────────────────┘ │
│                                     │
│  Password                           │
│  ┌───────────────────────────────┐ │
│  │ Enter password                │ │
│  └───────────────────────────────┘ │
│                                     │
│  Role                               │
│  ┌───────────────────────────────┐ │
│  │ USER ▼                        │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │      Create User              │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### Delete Confirmation Modal
```
┌─────────────────────────────────────┐
│  Confirm Delete                 [✕] │
├─────────────────────────────────────┤
│                                     │
│  Are you sure you want to delete    │
│  this user? This action cannot be   │
│  undone.                            │
│                                     │
│  ┌──────────────┐  ┌─────────────┐ │
│  │   Cancel     │  │   Delete    │ │
│  └──────────────┘  └─────────────┘ │
│      Gray              Red          │
└─────────────────────────────────────┘
```

## 🎯 Action Buttons

### Table Actions
```
┌──────────────────────────┐
│  ✏️    🚫    🗑️          │
│ Edit  Block  Delete      │
└──────────────────────────┘

Hover Effects:
✏️ → Blue color
🚫 → Orange (Active) / Green (Banned)
🗑️ → Red color
```

### Primary Button
```
┌─────────────────┐
│  ➕ Add User    │  ← Red background
└─────────────────┘    White text
                       Hover: Darker red
```

## 📱 Responsive Behavior

### Desktop (> 768px)
```
┌─────────────────────────────────────────────────┐
│  Search Box    [Role Filter]  [Status Filter]   │
└─────────────────────────────────────────────────┘
         Horizontal layout
```

### Mobile (< 768px)
```
┌─────────────────────────────┐
│  Search Box                 │
├─────────────────────────────┤
│  [Role Filter]              │
├─────────────────────────────┤
│  [Status Filter]            │
└─────────────────────────────┘
    Vertical stack
```

## 🎨 Color Scheme

### Badges
- **Admin:** `#FF9800` (Orange)
- **User:** `#2196F3` (Blue)
- **Client:** `#9C27B0` (Purple)
- **Developer:** `#00BCD4` (Cyan)
- **Active:** `#00c853` (Green)
- **Banned:** `#808080` (Gray)

### Buttons
- **Primary:** `#C81D3A` (Red)
- **Edit:** `#2196F3` (Blue)
- **Delete:** `#F44336` (Red)
- **Block:** `#FF9800` (Orange)
- **Unblock:** `#4CAF50` (Green)

### Backgrounds
- **Input:** `#F5EFF1` (Light pink)
- **Border:** `#E9DDE2` (Pink border)
- **Focus:** `#C81D3A` (Red border)

## 🔄 State Indicators

### Loading State
```
┌─────────────────────────────┐
│                             │
│         ⚡                  │
│      Loading...             │
│                             │
└─────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────┐
│     No users found          │
└─────────────────────────────┘
```

### Pagination Disabled
```
[← Previous]  ← Grayed out when on first page
[Next →]      ← Grayed out when on last page
```

## ✅ Interactive Elements

### Hover States
- **Table Row:** Light red background
- **Buttons:** Color change + slight scale
- **Pagination:** Background change
- **Filters:** Border color change

### Focus States
- **Inputs:** Red border + shadow
- **Selects:** Red border + shadow

### Active States
- **Pagination Number:** Red background
- **Current Filter:** Highlighted

---

**All UI elements follow the existing design system and maintain consistency with the dashboard.**
