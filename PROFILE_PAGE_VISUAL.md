# 👤 PROFILE PAGE - VISUAL GUIDE

## 📐 LAYOUT DIAGRAMS

### Desktop Layout (>1024px)
```
┌─────────────────────────────────────────────────────────────────────────────┐
│  NAVBAR                                                    [Switch] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Profile                                                                      │
│  Manage your personal information and account settings                       │
│                                                                               │
│  ┌─────────────────────────────────────────────┬─────────────────────────┐  │
│  │                                              │                         │  │
│  │  ┌──────────────────────────────────────┐  │  ┌───────────────────┐  │  │
│  │  │  ┌────────┐  John Developer          │  │  │   SETTINGS        │  │  │
│  │  │  │        │  @johndoe                 │  │  │                   │  │  │
│  │  │  │   JD   │  john@example.com         │  │  │  Email Notif [✓] │  │  │
│  │  │  │        │                            │  │  │  Push Notif  [✓] │  │  │
│  │  │  └────────┘  [DEVELOPER] [ACTIVE]     │  │  │  Privacy     [ ] │  │  │
│  │  │             [Edit Profile]             │  │  │                   │  │  │
│  │  └──────────────────────────────────────┘  │  └───────────────────┘  │  │
│  │                                              │                         │  │
│  │  ┌──────────────────────────────────────┐  │  ┌───────────────────┐  │  │
│  │  │  ACTIVITY OVERVIEW                    │  │  │   ACCOUNT         │  │  │
│  │  │                                        │  │  │   ACTIONS         │  │  │
│  │  │  ┌────────┐ ┌────────┐ ┌────────┐   │  │  │                   │  │  │
│  │  │  │ 📝  12 │ │ ⚡  3  │ │ ✅  8  │   │  │  │  [   LOGOUT   ]  │  │  │
│  │  │  │Applied │ │Progress│ │Complete│   │  │  │                   │  │  │
│  │  │  └────────┘ └────────┘ └────────┘   │  │  └───────────────────┘  │  │
│  │  │  ┌────────┐                          │  │                         │  │
│  │  │  │ 💰 $15K│                          │  │                         │  │
│  │  │  │Earnings│                          │  │                         │  │
│  │  │  └────────┘                          │  │                         │  │
│  │  └──────────────────────────────────────┘  │                         │  │
│  │                                              │                         │  │
│  │  ┌──────────────────────────────────────┐  │                         │  │
│  │  │  SECURITY                             │  │                         │  │
│  │  │                                        │  │                         │  │
│  │  │  [Change Password]                    │  │                         │  │
│  │  └──────────────────────────────────────┘  │                         │  │
│  │                                              │                         │  │
│  └─────────────────────────────────────────────┴─────────────────────────┘  │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)
```
┌─────────────────────────────────┐
│  ☰  Profile            [👤]     │
├─────────────────────────────────┤
│                                 │
│  Profile                        │
│  Manage your account            │
│                                 │
│  ┌───────────────────────────┐ │
│  │   SETTINGS                │ │
│  │                           │ │
│  │   Email Notif      [✓]   │ │
│  │   Push Notif       [✓]   │ │
│  │   Privacy          [ ]   │ │
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │   LOGOUT                  │ │
│  │   [     LOGOUT      ]     │ │
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │      ┌────────┐            │ │
│  │      │        │            │ │
│  │      │   JD   │            │ │
│  │      │        │            │ │
│  │      └────────┘            │ │
│  │   [Change Photo]           │ │
│  │                            │ │
│  │   John Developer           │ │
│  │   @johndoe                 │ │
│  │   john@example.com         │ │
│  │                            │ │
│  │   [DEVELOPER] [ACTIVE]     │ │
│  │   [Edit Profile]           │ │
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │  ACTIVITY OVERVIEW         │ │
│  │                            │ │
│  │  ┌─────────────────────┐  │ │
│  │  │ 📝  12              │  │ │
│  │  │ Projects Applied    │  │ │
│  │  └─────────────────────┘  │ │
│  │  ┌─────────────────────┐  │ │
│  │  │ ⚡  3               │  │ │
│  │  │ In Progress         │  │ │
│  │  └─────────────────────┘  │ │
│  │  ┌─────────────────────┐  │ │
│  │  │ ✅  8               │  │ │
│  │  │ Completed           │  │ │
│  │  └─────────────────────┘  │ │
│  │  ┌─────────────────────┐  │ │
│  │  │ 💰  $15,420         │  │ │
│  │  │ Total Earnings      │  │ │
│  │  └─────────────────────┘  │ │
│  └───────────────────────────┘ │
│                                 │
│  ┌───────────────────────────┐ │
│  │  SECURITY                  │ │
│  │  [Change Password]         │ │
│  └───────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

---

## 🔄 USER FLOWS

### Flow 1: Edit Profile
```
┌─────────────┐
│   Profile   │
│    Page     │
└──────┬──────┘
       │
       │ Click "Edit Profile"
       ▼
┌─────────────┐
│  Edit Form  │
│   Visible   │
└──────┬──────┘
       │
       ├─────────────────┐
       │                 │
       │ Edit Fields     │ Click "Cancel"
       ▼                 ▼
┌─────────────┐    ┌─────────────┐
│   Update    │    │   Revert    │
│   Fields    │    │  Changes    │
└──────┬──────┘    └──────┬──────┘
       │                  │
       │ Click "Save"     │
       ▼                  │
┌─────────────┐           │
│   Success   │           │
│   Message   │           │
└──────┬──────┘           │
       │                  │
       ▼                  ▼
┌─────────────────────────┐
│   Profile Updated       │
│   View Mode             │
└─────────────────────────┘
```

### Flow 2: Change Password
```
┌─────────────┐
│   Profile   │
│    Page     │
└──────┬──────┘
       │
       │ Click "Change Password"
       ▼
┌─────────────┐
│  Password   │
│    Form     │
└──────┬──────┘
       │
       │ Enter Passwords
       ▼
┌─────────────┐
│  Validate   │
│   Inputs    │
└──────┬──────┘
       │
       ├──────────────────┐
       │                  │
       │ Valid            │ Invalid
       ▼                  ▼
┌─────────────┐    ┌─────────────┐
│   Update    │    │    Show     │
│  Password   │    │    Error    │
└──────┬──────┘    └──────┬──────┘
       │                  │
       │                  │ Fix & Retry
       ▼                  │
┌─────────────┐           │
│   Success   │           │
│   Message   │           │
└──────┬──────┘           │
       │                  │
       ▼                  ▼
┌─────────────────────────┐
│   Form Cleared          │
│   Back to View          │
└─────────────────────────┘
```

### Flow 3: Logout
```
┌─────────────┐
│   Profile   │
│    Page     │
└──────┬──────┘
       │
       │ Click "Logout"
       ▼
┌─────────────┐
│ Confirmation│
│   Modal     │
└──────┬──────┘
       │
       ├──────────────────┐
       │                  │
       │ Confirm          │ Cancel
       ▼                  ▼
┌─────────────┐    ┌─────────────┐
│   Clear     │    │    Stay     │
│  Session    │    │   Logged    │
└──────┬──────┘    └─────────────┘
       │
       │ Remove token, user, role
       ▼
┌─────────────┐
│  Navigate   │
│  to /login  │
└─────────────┘
```

---

## 🎨 COMPONENT BREAKDOWN

### Profile Overview Card
```
┌────────────────────────────────────────────┐
│  ┌────────┐  Name: John Developer          │
│  │        │  Username: @johndoe             │
│  │   JD   │  Email: john@example.com        │
│  │        │                                 │
│  └────────┘  Badges: [DEVELOPER] [ACTIVE]  │
│  [Change    Button: [Edit Profile]          │
│   Photo]                                    │
└────────────────────────────────────────────┘

Elements:
- Avatar (120x120px, circular)
- Change Photo button
- Name (h2, 1.75rem)
- Username (gray, 1rem)
- Email (muted, 0.875rem)
- Role badge (gradient)
- Status badge (green)
- Edit button (primary red)
```

### Edit Form
```
┌────────────────────────────────────────────┐
│  Edit Profile Information                  │
│                                            │
│  ┌──────────────┐  ┌──────────────┐      │
│  │ Full Name    │  │ Username     │      │
│  └──────────────┘  └──────────────┘      │
│                                            │
│  ┌──────────────┐  ┌──────────────┐      │
│  │ Email        │  │ Phone        │      │
│  └──────────────┘  └──────────────┘      │
│                                            │
│  ┌────────────────────────────────┐       │
│  │ Location                       │       │
│  └────────────────────────────────┘       │
│                                            │
│  ┌────────────────────────────────┐       │
│  │ Bio (textarea)                 │       │
│  │                                │       │
│  └────────────────────────────────┘       │
│                                            │
│  [Save Changes]  [Cancel]                 │
└────────────────────────────────────────────┘

Layout:
- 2-column grid for inputs
- Full-width for location & bio
- Buttons at bottom
```

### Stats Grid
```
┌────────────────────────────────────────────┐
│  Activity Overview                         │
│                                            │
│  ┌──────────────┐  ┌──────────────┐      │
│  │ 📝  12       │  │ ⚡  3        │      │
│  │ Applied      │  │ In Progress  │      │
│  └──────────────┘  └──────────────┘      │
│                                            │
│  ┌──────────────┐  ┌──────────────┐      │
│  │ ✅  8        │  │ 💰  $15,420  │      │
│  │ Completed    │  │ Earnings     │      │
│  └──────────────┘  └──────────────┘      │
└────────────────────────────────────────────┘

Structure:
- 2x2 grid on desktop
- 1 column on mobile
- Icon + number + label
- Hover effect (border color change)
```

### Password Form
```
┌────────────────────────────────────────────┐
│  Security                                  │
│                                            │
│  ┌────────────────────────────────┐       │
│  │ Current Password               │       │
│  └────────────────────────────────┘       │
│                                            │
│  ┌────────────────────────────────┐       │
│  │ New Password                   │       │
│  └────────────────────────────────┘       │
│                                            │
│  ┌────────────────────────────────┐       │
│  │ Confirm New Password           │       │
│  └────────────────────────────────┘       │
│                                            │
│  [Update Password]  [Cancel]              │
└────────────────────────────────────────────┘

Validation:
- Passwords must match
- Min 6 characters
- Show error messages
```

### Settings Panel
```
┌────────────────────────────────────────────┐
│  Settings                                  │
│                                            │
│  ┌────────────────────────────────────┐   │
│  │ Email Notifications          [✓]  │   │
│  │ Receive email updates              │   │
│  └────────────────────────────────────┘   │
│                                            │
│  ┌────────────────────────────────────┐   │
│  │ Push Notifications           [✓]  │   │
│  │ Get instant alerts                 │   │
│  └────────────────────────────────────┘   │
│                                            │
│  ┌────────────────────────────────────┐   │
│  │ Privacy Mode                 [ ]  │   │
│  │ Hide profile from search           │   │
│  └────────────────────────────────────┘   │
└────────────────────────────────────────────┘

Toggle Switch:
- 50px width, 26px height
- Smooth 0.3s transition
- Red when active (#C81D3A)
- Gray when inactive (#E9DDE2)
```

---

## 🎨 COLOR USAGE

### Primary Elements
```
┌─────────────────────────────────────┐
│  Element          │  Color          │
├─────────────────────────────────────┤
│  Background       │  #F5EFF1        │
│  Cards            │  #FFFFFF        │
│  Borders          │  #E9DDE2        │
│  Primary Button   │  #C81D3A        │
│  Button Hover     │  #A3152E        │
│  Text Primary     │  #2B0F14        │
│  Text Secondary   │  #6E5A60        │
│  Text Muted       │  #8C7A80        │
│  Success          │  #2E7D32        │
│  Error            │  #C62828        │
│  Badge Gradient   │  #C81D3A→#E91E63│
└─────────────────────────────────────┘
```

### State Colors
```
Active Badge:    #E8F5E9 (bg) + #2E7D32 (text)
Error Message:   #FFEBEE (bg) + #C62828 (text)
Success Message: #E8F5E9 (bg) + #2E7D32 (text)
Hover State:     rgba(200, 29, 58, 0.1)
Focus Ring:      rgba(200, 29, 58, 0.1)
```

---

## 📏 SPACING SYSTEM

```
┌─────────────────────────────────────┐
│  Size    │  Value   │  Usage        │
├─────────────────────────────────────┤
│  xs      │  0.5rem  │  Small gaps   │
│  sm      │  0.75rem │  Tight space  │
│  md      │  1rem    │  Default gap  │
│  lg      │  1.5rem  │  Section gap  │
│  xl      │  2rem    │  Card padding │
│  2xl     │  3rem    │  Page margin  │
└─────────────────────────────────────┘

Card Padding:     2rem
Section Gap:      1.5rem
Form Field Gap:   1.25rem
Button Padding:   0.75rem 1.5rem
Input Padding:    0.75rem 1rem
```

---

## 🔤 TYPOGRAPHY

```
┌─────────────────────────────────────────────┐
│  Element          │  Size    │  Weight      │
├─────────────────────────────────────────────┤
│  Page Title       │  2rem    │  700 (Bold)  │
│  Card Title       │  1.25rem │  700 (Bold)  │
│  Name             │  1.75rem │  700 (Bold)  │
│  Username         │  1rem    │  400 (Normal)│
│  Email            │  0.875rem│  400 (Normal)│
│  Label            │  0.875rem│  600 (SemiBold)│
│  Input Text       │  0.875rem│  400 (Normal)│
│  Button Text      │  1rem    │  600 (SemiBold)│
│  Badge Text       │  0.75rem │  600 (SemiBold)│
│  Stat Number      │  1.5rem  │  700 (Bold)  │
│  Stat Label       │  0.875rem│  400 (Normal)│
└─────────────────────────────────────────────┘
```

---

## 🎭 ANIMATIONS

### Hover Effects
```css
/* Button Hover */
.btn-edit-profile:hover {
  background: #A3152E;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(200, 29, 58, 0.3);
  transition: all 0.3s ease;
}

/* Card Hover */
.stat-item:hover {
  border-color: #C81D3A;
  box-shadow: 0 4px 12px rgba(200, 29, 58, 0.1);
  transition: all 0.3s ease;
}

/* Toggle Switch */
.toggle-slider {
  transition: 0.3s;
}
```

### Loading State
```
┌─────────────────────────────────┐
│                                 │
│         ⚪ Spinning              │
│         Loading...              │
│                                 │
└─────────────────────────────────┘

Animation: Rotate 360deg in 1s
Border: 4px solid #E9DDE2
Border-top: 4px solid #C81D3A
```

---

## 📱 BREAKPOINTS

```
Desktop:  > 1024px  (Two-column layout)
Tablet:   768-1024px (Single column, sidebar top)
Mobile:   < 768px   (Single column, stacked)

Media Queries:
@media (max-width: 1024px) { ... }
@media (max-width: 768px) { ... }
```

---

## 🎯 INTERACTION STATES

### Button States
```
Default:  #C81D3A, no shadow
Hover:    #A3152E, translateY(-2px), shadow
Active:   #A3152E, translateY(0), shadow
Disabled: opacity: 0.6, cursor: not-allowed
```

### Input States
```
Default:  border: #E9DDE2
Focus:    border: #C81D3A, ring: rgba(200,29,58,0.1)
Error:    border: #C62828, text: #C62828
Success:  border: #2E7D32, text: #2E7D32
```

### Toggle States
```
Off:  background: #E9DDE2, slider: left
On:   background: #C81D3A, slider: right
```

---

## 🎨 VISUAL HIERARCHY

```
Level 1: Page Title (2rem, bold)
         ↓
Level 2: Card Titles (1.25rem, bold)
         ↓
Level 3: Section Labels (0.875rem, semibold)
         ↓
Level 4: Body Text (0.875rem, normal)
         ↓
Level 5: Helper Text (0.75rem, muted)
```

---

## 📊 STATS COMPARISON

### Developer Stats
```
┌──────────────┐  ┌──────────────┐
│ 📝  12       │  │ ⚡  3        │
│ Applied      │  │ In Progress  │
└──────────────┘  └──────────────┘

┌──────────────┐  ┌──────────────┐
│ ✅  8        │  │ 💰  $15,420  │
│ Completed    │  │ Earnings     │
└──────────────┘  └──────────────┘
```

### Client Stats
```
┌──────────────┐  ┌──────────────┐
│ 📋  15       │  │ ⚡  5        │
│ Created      │  │ Active       │
└──────────────┘  └──────────────┘

┌──────────────┐  ┌──────────────┐
│ ✅  10       │  │ 💰  $28,500  │
│ Completed    │  │ Spent        │
└──────────────┘  └──────────────┘
```

---

**Visual Guide Complete** ✅

All layouts, flows, and components documented with ASCII diagrams for easy reference.
