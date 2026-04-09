# Application System - Visual Guide

## 🎨 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION SYSTEM                        │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐
│    DEVELOPER     │         │      CLIENT      │
│                  │         │                  │
│  Browse Projects │         │   View Projects  │
│        ↓         │         │        ↓         │
│   Apply Now      │         │  View Apps       │
│        ↓         │         │        ↓         │
│  Fill Form       │         │  Accept/Reject   │
│        ↓         │         │                  │
│  Track Status    │         │                  │
└──────────────────┘         └──────────────────┘
         │                            │
         └────────────┬───────────────┘
                      ↓
         ┌────────────────────────┐
         │   APPLICATION API      │
         │  /api/applications     │
         └────────────────────────┘
                      ↓
         ┌────────────────────────┐
         │   PostgreSQL Database  │
         │   applications table   │
         └────────────────────────┘
```

## 📱 Developer UI Flow

```
┌─────────────────────────────────────────────────────────┐
│  Browse Projects (/developer/browse)                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │  Project Card    │  │  Project Card    │           │
│  │  Title: Website  │  │  Title: App      │           │
│  │  Budget: $2500   │  │  Budget: $5000   │           │
│  │  [Apply Now]     │  │  [Apply Now]     │  ← Click  │
│  └──────────────────┘  └──────────────────┘           │
└─────────────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│  Apply Modal                                             │
├─────────────────────────────────────────────────────────┤
│  Project: E-commerce Website                            │
│                                                          │
│  Cover Letter: *                                         │
│  ┌────────────────────────────────────────────────┐    │
│  │ I have 5 years experience in...                │    │
│  └────────────────────────────────────────────────┘    │
│                                                          │
│  Bid Amount: *        Delivery Time: *                  │
│  ┌──────────────┐    ┌──────────────┐                  │
│  │ 2500         │    │ 14           │                  │
│  └──────────────┘    └──────────────┘                  │
│                                                          │
│  [Cancel]  [Submit Proposal]  ← Click                   │
└─────────────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│  My Applications (/developer/applications)              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  E-commerce Website              [PENDING]       │  │
│  │  Bid: $2500  |  Delivery: 14 days                │  │
│  │  Applied: 2 days ago                             │  │
│  │  Cover Letter: I have 5 years...                 │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Mobile App                      [ACCEPTED] ✓    │  │
│  │  Bid: $5000  |  Delivery: 30 days                │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 👔 Client UI Flow

```
┌─────────────────────────────────────────────────────────┐
│  My Projects (/client/projects)                         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  E-commerce Website                    $2500     │  │
│  │  Build a modern e-commerce platform...           │  │
│  │  [View Applications]  ← Click                    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────────┐
│  Applications (3)                                        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  John Doe                        [PENDING]       │  │
│  │  john@example.com                                │  │
│  │  Bid: $2500  |  Delivery: 14 days                │  │
│  │  Cover Letter: I have 5 years experience...      │  │
│  │  [Accept]  [Reject]  ← Click                     │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Jane Smith                      [PENDING]       │  │
│  │  jane@example.com                                │  │
│  │  Bid: $2200  |  Delivery: 10 days                │  │
│  │  [Accept]  [Reject]                              │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Mike Johnson                    [REJECTED] ✗    │  │
│  │  mike@example.com                                │  │
│  │  Bid: $3000  |  Delivery: 20 days                │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Status Flow Diagram

```
┌──────────────────────────────────────────────────────┐
│                  APPLICATION LIFECYCLE                │
└──────────────────────────────────────────────────────┘

Developer Submits
      ↓
┌─────────────┐
│   PENDING   │  ← Yellow Badge
└─────────────┘
      ↓
Client Reviews
      ↓
   ┌──────┴──────┐
   ↓             ↓
┌──────────┐  ┌──────────┐
│ ACCEPTED │  │ REJECTED │
│ Green ✓  │  │  Red ✗   │
└──────────┘  └──────────┘
```

## 🗄️ Database Relationships

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   USERS     │         │   APPLICATIONS   │         │  PROJECTS   │
├─────────────┤         ├──────────────────┤         ├─────────────┤
│ id          │◄────────│ developer_id (FK)│         │ id          │
│ username    │         │ project_id (FK)  │────────►│ title       │
│ email       │         │ cover_letter     │         │ description │
│ role        │         │ bid_amount       │         │ budget      │
└─────────────┘         │ delivery_time    │         └─────────────┘
                        │ status           │
                        │ created_at       │
                        └──────────────────┘
                        
                        Unique Constraint:
                        (project_id, developer_id)
```

## 🔐 Security Flow

```
┌──────────────────────────────────────────────────────┐
│                  REQUEST FLOW                         │
└──────────────────────────────────────────────────────┘

Frontend Request
      ↓
JWT Token in Header
      ↓
Backend Receives
      ↓
JwtAuthenticationFilter
      ↓
Extract Username & Role
      ↓
@PreAuthorize Check
      ↓
   ┌──────┴──────┐
   ↓             ↓
Authorized    Unauthorized
   ↓             ↓
Process      403 Error
Request
   ↓
Return Response
```

## 📊 API Request/Response Examples

### Create Application

**Request:**
```
POST /api/applications
Authorization: Bearer eyJhbGc...
Content-Type: application/json

{
  "projectId": 1,
  "coverLetter": "I have 5 years experience...",
  "bidAmount": 2500,
  "deliveryTime": 14
}
```

**Response:**
```json
{
  "id": 1,
  "projectId": 1,
  "projectTitle": "E-commerce Website",
  "developerId": 5,
  "developerName": "John Doe",
  "developerEmail": "john@example.com",
  "coverLetter": "I have 5 years experience...",
  "bidAmount": 2500,
  "deliveryTime": 14,
  "status": "PENDING",
  "createdAt": "2024-01-15T10:30:00"
}
```

### Update Status

**Request:**
```
PATCH /api/applications/1/status
Authorization: Bearer eyJhbGc...
Content-Type: application/json

{
  "status": "ACCEPTED"
}
```

**Response:**
```json
{
  "id": 1,
  "status": "ACCEPTED",
  ...
}
```

## 🎨 Color Scheme

```
Status Badges:
┌─────────────────────────────────────┐
│ PENDING   │ Yellow  │ #fef3c7      │
│ ACCEPTED  │ Green   │ #d1fae5      │
│ REJECTED  │ Red     │ #fee2e2      │
└─────────────────────────────────────┘

Buttons:
┌─────────────────────────────────────┐
│ Primary   │ Blue    │ #3b82f6      │
│ Secondary │ Gray    │ #f3f4f6      │
│ Accept    │ Green   │ #10b981      │
│ Reject    │ Red     │ #ef4444      │
└─────────────────────────────────────┘
```

## 📱 Responsive Design

```
Desktop (>1200px):
┌────────┬────────┬────────┐
│ Card 1 │ Card 2 │ Card 3 │
├────────┼────────┼────────┤
│ Card 4 │ Card 5 │ Card 6 │
└────────┴────────┴────────┘

Tablet (768-1200px):
┌────────┬────────┐
│ Card 1 │ Card 2 │
├────────┼────────┤
│ Card 3 │ Card 4 │
└────────┴────────┘

Mobile (<768px):
┌────────┐
│ Card 1 │
├────────┤
│ Card 2 │
├────────┤
│ Card 3 │
└────────┘
```

## ✅ Feature Checklist

```
Developer Features:
☑ Browse projects
☑ Apply with modal
☑ Form validation
☑ Submit application
☑ View applications
☑ Track status
☑ Prevent duplicates

Client Features:
☑ View projects
☑ See applications
☑ Review proposals
☑ Accept applications
☑ Reject applications
☑ Status updates

Technical:
☑ JWT authentication
☑ Role-based access
☑ Database integration
☑ Error handling
☑ Responsive design
☑ Clean UI/UX
```

---

**Visual Guide Complete** ✨

This system provides a complete, professional application workflow for the DevLance platform.
