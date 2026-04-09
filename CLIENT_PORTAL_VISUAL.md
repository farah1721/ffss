# Client Portal - Visual Workflow Guide

## 🎯 Complete Client-Developer Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLIENT PORTAL WORKFLOW                        │
└─────────────────────────────────────────────────────────────────┘

STEP 1: CLIENT POSTS PROJECT
┌──────────────────────────┐
│  Client Dashboard        │
│  ┌────────────────────┐  │
│  │ + Post New Project │  │
│  └────────────────────┘  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Post Project Form       │
│  • Title                 │
│  • Description           │
│  • Budget: $5000         │
│  • Skills: React, Node   │
│  • Deadline              │
│  [Submit]                │
└──────────┬───────────────┘
           │
           ▼
    Project Created
    status: PENDING
    clientId: 123


STEP 2: DEVELOPER SEES PROJECT
┌──────────────────────────┐
│  Developer Browse        │
│  ┌────────────────────┐  │
│  │ E-commerce Website │  │
│  │ Budget: $5000      │  │
│  │ Skills: React,Node │  │
│  │ [Apply Now]        │  │
│  └────────────────────┘  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Application Modal       │
│  • Cover Letter          │
│  • Bid Amount: $4500     │
│  • Delivery: 30 days     │
│  [Submit Application]    │
└──────────┬───────────────┘
           │
           ▼
    Application Created
    status: PENDING
    developerId: 456


STEP 3: CLIENT REVIEWS APPLICATIONS
┌──────────────────────────┐
│  My Projects             │
│  ┌────────────────────┐  │
│  │ E-commerce Website │  │
│  │ Status: PENDING    │  │
│  │ [View Details]     │  │
│  └────────────────────┘  │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  Project Details                     │
│  ┌────────────────────────────────┐  │
│  │ Applications (3)               │  │
│  │                                │  │
│  │ ┌──────────────────────────┐  │  │
│  │ │ John Doe                 │  │  │
│  │ │ Bid: $4500               │  │  │
│  │ │ Delivery: 30 days        │  │  │
│  │ │ Cover Letter: ...        │  │  │
│  │ │ [Reject] [Accept ✅]     │  │  │
│  │ └──────────────────────────┘  │  │
│  └────────────────────────────────┘  │
└──────────┬───────────────────────────┘
           │
           ▼
    Client clicks [Accept]


STEP 4: DEVELOPER ASSIGNED
┌──────────────────────────┐
│  System Updates:         │
│  • project.developerId   │
│    = 456                 │
│  • project.status        │
│    = ONGOING             │
│  • application.status    │
│    = ACCEPTED            │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Project Details         │
│  ┌────────────────────┐  │
│  │ Assigned Developer │  │
│  │ John Doe           │  │
│  │ [Open Chat]        │  │
│  └────────────────────┘  │
│  Progress: 0%            │
└──────────────────────────┘


STEP 5: CHAT ENABLED
┌─────────────────────┐     ┌─────────────────────┐
│  Client Messages    │◄───►│ Developer Messages  │
│  ┌───────────────┐  │     │  ┌───────────────┐  │
│  │ John Doe      │  │     │  │ Client Name   │  │
│  │ E-commerce    │  │     │  │ E-commerce    │  │
│  │ Project       │  │     │  │ Project       │  │
│  │               │  │     │  │               │  │
│  │ [Type msg...] │  │     │  │ [Type msg...] │  │
│  └───────────────┘  │     │  └───────────────┘  │
└─────────────────────┘     └─────────────────────┘


STEP 6: DEVELOPER WORKS
┌──────────────────────────┐
│  Developer My Work       │
│  ┌────────────────────┐  │
│  │ E-commerce Website │  │
│  │ Client: Client Name│  │
│  │ Progress: 50%      │  │
│  │ [Update Progress]  │  │
│  └────────────────────┘  │
└──────────────────────────┘


STEP 7: CLIENT TRACKS PROGRESS
┌──────────────────────────┐
│  Client Dashboard        │
│  ┌────────────────────┐  │
│  │ E-commerce Website │  │
│  │ Developer: John    │  │
│  │ Status: ONGOING    │  │
│  │ ████████░░ 50%     │  │
│  │ [View]             │  │
│  └────────────────────┘  │
└──────────────────────────┘


STEP 8: PROJECT COMPLETED
┌──────────────────────────┐
│  Developer Updates       │
│  Progress: 100%          │
│  Status: COMPLETED       │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  Client Payments         │
│  ┌────────────────────┐  │
│  │ E-commerce Website │  │
│  │ Amount: $4500      │  │
│  │ Status: PAID ✅    │  │
│  │ Date: 2024-01-15   │  │
│  └────────────────────┘  │
└──────────────────────────┘
```

## 📊 Page Navigation Map

```
CLIENT PORTAL
├── Dashboard (/client/dashboard)
│   ├── Stats Cards
│   ├── Recent Projects Table
│   └── [View All] → My Projects
│
├── My Projects (/client/projects)
│   ├── Project Cards Grid
│   ├── [+ Post New Project] → Post Project
│   └── [View Details] → Project Details
│
├── Post Project (/client/projects/create)
│   ├── Project Form
│   └── [Submit] → My Projects
│
├── Project Details (/client/projects/:id)
│   ├── Project Info
│   ├── Assigned Developer
│   ├── Progress Bar
│   ├── Applications List
│   │   ├── [Accept] → Assign Developer
│   │   └── [Reject] → Update Status
│   └── [Open Chat] → Messages
│
├── Find Developers (/client/developers)
│   ├── Search Bar
│   ├── Developer Cards
│   ├── [View Profile]
│   └── [Message] → Messages
│
├── Messages (/client/messages)
│   ├── Conversations List
│   ├── Chat Window
│   └── Message Input
│
├── Payments (/client/payments)
│   ├── Stats Cards
│   └── Transactions Table
│
└── Profile (/client/profile)
    ├── Personal Info
    ├── Change Password
    └── Settings
```

## 🔄 Data Flow Diagram

```
┌─────────────┐
│   CLIENT    │
└──────┬──────┘
       │
       │ POST /api/projects
       │ { title, description, budget, clientId }
       ▼
┌─────────────┐
│   BACKEND   │
└──────┬──────┘
       │
       │ Save to Database
       │ status: PENDING
       ▼
┌─────────────┐
│  DATABASE   │
└──────┬──────┘
       │
       │ GET /api/projects
       ▼
┌─────────────┐
│  DEVELOPER  │
└──────┬──────┘
       │
       │ POST /api/applications
       │ { projectId, developerId, bidAmount }
       ▼
┌─────────────┐
│   BACKEND   │
└──────┬──────┘
       │
       │ Save Application
       │ status: PENDING
       ▼
┌─────────────┐
│  DATABASE   │
└──────┬──────┘
       │
       │ GET /api/applications/project/:id
       ▼
┌─────────────┐
│   CLIENT    │
└──────┬──────┘
       │
       │ PATCH /api/applications/:id/status
       │ { status: ACCEPTED }
       │
       │ PUT /api/projects/:id
       │ { developerId, status: ONGOING }
       ▼
┌─────────────┐
│   BACKEND   │
└──────┬──────┘
       │
       │ Update Database
       ▼
┌─────────────┐
│  DATABASE   │
└─────────────┘
```

## 🎨 UI Component Hierarchy

```
ClientLayout
├── ClientSidebar
│   ├── Brand Logo
│   ├── Navigation Items
│   │   ├── Dashboard
│   │   ├── My Projects
│   │   ├── Post Project
│   │   ├── Find Developers
│   │   ├── Messages
│   │   ├── Payments
│   │   └── Profile
│   └── User Info
│
├── ClientNavbar
│   ├── Toggle Button
│   ├── Search Bar
│   └── User Menu
│
└── Content Area (Outlet)
    │
    ├── ClientDashboard
    │   ├── Stats Grid
    │   │   ├── Total Projects Card
    │   │   ├── Active Projects Card
    │   │   ├── Completed Projects Card
    │   │   └── Total Spent Card
    │   └── Recent Projects Table
    │
    ├── ClientProjects
    │   ├── Page Header
    │   │   └── [+ Post New Project]
    │   └── Projects Grid
    │       └── Project Card
    │           ├── Title & Status
    │           ├── Description
    │           ├── Tech Tags
    │           ├── Details (Budget, Developer)
    │           ├── Progress Bar
    │           └── [View Details]
    │
    ├── PostProject
    │   └── Project Form
    │       ├── Title Input
    │       ├── Description Textarea
    │       ├── Budget Input
    │       ├── Technologies Input
    │       ├── Deadline Input
    │       ├── Image URL Input
    │       └── [Cancel] [Submit]
    │
    ├── ProjectDetails
    │   ├── Project Info Card
    │   │   ├── Header (Title, Status, Budget)
    │   │   ├── Description
    │   │   ├── Technologies
    │   │   ├── Assigned Developer
    │   │   └── Progress Bar
    │   └── Applications Section
    │       └── Application Card
    │           ├── Developer Info
    │           ├── Bid Amount
    │           ├── Delivery Time
    │           ├── Cover Letter
    │           └── [Reject] [Accept]
    │
    ├── FindDevelopers
    │   ├── Search Bar
    │   └── Developers Grid
    │       └── Developer Card
    │           ├── Avatar
    │           ├── Name & Email
    │           ├── Skills Tags
    │           ├── Bio
    │           └── [View Profile] [Message]
    │
    ├── ClientMessages
    │   ├── Conversations Panel
    │   │   └── Conversation Item
    │   │       ├── Avatar
    │   │       ├── Name & Project
    │   │       ├── Last Message
    │   │       └── Unread Badge
    │   └── Chat Panel
    │       ├── Chat Header
    │       ├── Messages List
    │       │   └── Message Bubble
    │       └── Input Area
    │
    └── ClientPayments
        ├── Stats Grid
        │   ├── Total Spent Card
        │   └── Pending Payments Card
        └── Transactions Table
            └── Transaction Row
                ├── Project Title
                ├── Developer
                ├── Amount
                ├── Status Badge
                └── Date
```

## 🔐 Access Control

```
Route Protection:
/client/* → Requires JWT Token + CLIENT role

Data Filtering:
- Projects: Filter by clientId
- Messages: Filter by userId
- Transactions: Filter by clientId
- Applications: Filter by projectId (owned by client)
```

## 📱 Responsive Breakpoints

```
Desktop (> 1024px):
├── Full sidebar visible
├── Grid: 3 columns
└── Table: All columns

Tablet (768px - 1024px):
├── Collapsible sidebar
├── Grid: 2 columns
└── Table: Scrollable

Mobile (< 768px):
├── Hamburger menu
├── Grid: 1 column
└── Table: Stacked cards
```

---

**This visual guide shows the complete flow from project creation to completion!**
