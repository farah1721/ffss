# Application / Proposal System

## 🎯 Overview

Complete application system that allows Developers to apply to projects and Clients to review and manage those applications.

## ✨ Features

### Developer Features
- ✅ Browse available projects
- ✅ Apply to projects with proposals
- ✅ Submit cover letter, bid amount, and delivery time
- ✅ Track application status (Pending/Accepted/Rejected)
- ✅ View all submitted applications
- ✅ Prevent duplicate applications

### Client Features
- ✅ View all applications for their projects
- ✅ Review developer proposals
- ✅ Accept or reject applications
- ✅ See developer details (name, email)
- ✅ Track application history

## 🚀 Quick Start

### 1. Database Setup

Run the SQL migration:

```bash
cd Devlance/devlance-backend
psql -U postgres -d devlance -f create_applications_table.sql
```

### 2. Start Backend

```bash
cd Devlance/devlance-backend
mvn spring-boot:run
```

### 3. Start Frontend

```bash
cd Devlance/devlance-frontend
npm start
```

## 📋 User Flow

### Developer Flow

1. **Browse Projects**
   - Navigate to `/developer/browse`
   - View available projects
   - Click "Apply Now" on desired project

2. **Submit Application**
   - Fill out the application form:
     - Cover Letter (required)
     - Bid Amount (required)
     - Delivery Time in days (required)
   - Click "Submit Proposal"

3. **Track Applications**
   - Navigate to `/developer/applications`
   - View all submitted applications
   - See status: Pending (yellow), Accepted (green), Rejected (red)

### Client Flow

1. **View Projects**
   - Navigate to `/client/projects`
   - See all your projects

2. **Review Applications**
   - Click "View Applications" on any project
   - See all developer proposals
   - Review:
     - Developer name and email
     - Cover letter
     - Bid amount
     - Delivery time

3. **Manage Applications**
   - Click "Accept" to approve a proposal
   - Click "Reject" to decline a proposal
   - Status updates instantly

## 🔌 API Endpoints

### Create Application
```
POST /api/applications
Authorization: Bearer <token> (DEVELOPER role required)

Body:
{
  "projectId": 1,
  "coverLetter": "I am experienced in...",
  "bidAmount": 2500,
  "deliveryTime": 14
}

Response: ApplicationResponse
```

### Get Developer Applications
```
GET /api/applications/developer
Authorization: Bearer <token> (DEVELOPER role required)

Response: List<ApplicationResponse>
```

### Get Project Applications
```
GET /api/applications/project/{projectId}
Authorization: Bearer <token> (CLIENT or ADMIN role required)

Response: List<ApplicationResponse>
```

### Update Application Status
```
PATCH /api/applications/{id}/status
Authorization: Bearer <token> (CLIENT or ADMIN role required)

Body:
{
  "status": "ACCEPTED" | "REJECTED"
}

Response: ApplicationResponse
```

## 📁 File Structure

### Backend Files

```
devlance-backend/
├── entity/
│   └── Application.java                    # Application entity
├── repository/
│   └── ApplicationRepository.java          # Database operations
├── dto/
│   ├── CreateApplicationRequest.java       # Create request DTO
│   ├── UpdateApplicationStatusRequest.java # Status update DTO
│   └── ApplicationResponse.java            # Response DTO
├── service/
│   └── ApplicationService.java             # Business logic
├── controller/
│   └── ApplicationController.java          # REST endpoints
└── create_applications_table.sql           # Database migration
```

### Frontend Files

```
devlance-frontend/
├── components/
│   └── ApplyModal/
│       ├── ApplyModal.tsx                  # Apply modal component
│       └── ApplyModal.css                  # Modal styles
├── pages/
│   ├── Developer/
│   │   └── pages/
│   │       ├── MyApplications.tsx          # Developer applications page
│   │       ├── MyApplications.css          # Page styles
│   │       └── BrowseProjects.tsx          # Updated with apply button
│   └── Client/
│       ├── pages/
│       │   ├── ClientProjects.tsx          # Client projects page
│       │   └── ClientProjects.css          # Page styles
│       └── components/
│           ├── ProjectApplications.tsx     # Applications list component
│           └── ProjectApplications.css     # Component styles
└── services/
    └── api.ts                              # Updated with application service
```

## 🔐 Security

- JWT token authentication required
- Role-based access control:
  - DEVELOPER: Can create and view own applications
  - CLIENT: Can view applications for their projects and update status
  - ADMIN: Full access to all applications
- Developer ID extracted from JWT token (not from frontend)
- Prevents duplicate applications (unique constraint)

## 🎨 UI Design

### Apply Modal
- Clean, centered modal
- Professional form layout
- Real-time validation
- Error messages
- Loading states

### My Applications (Developer)
- Card-based layout
- Color-coded status badges
- Responsive grid (1-3 columns)
- Shows all application details

### Project Applications (Client)
- List view with expandable details
- Developer information prominent
- Accept/Reject buttons for pending applications
- Status badges for completed actions

## ✅ Validation

### Frontend Validation
- Cover letter cannot be empty
- Bid amount must be positive number
- Delivery time must be positive number
- Shows error messages below fields

### Backend Validation
- @NotNull and @NotBlank annotations
- Prevents duplicate applications
- Validates user roles
- Checks project and user existence

## 🔄 Status Flow

```
PENDING → ACCEPTED
        → REJECTED
```

- Default status: PENDING
- Only CLIENT or ADMIN can change status
- Status changes are permanent (no undo)
- UI updates instantly after status change

## 📊 Database Schema

```sql
applications
├── id (BIGSERIAL PRIMARY KEY)
├── project_id (BIGINT, FK to projects)
├── developer_id (BIGINT, FK to users)
├── cover_letter (TEXT)
├── bid_amount (DECIMAL)
├── delivery_time (INTEGER)
├── status (VARCHAR - PENDING/ACCEPTED/REJECTED)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

Indexes:
- project_id
- developer_id
- status

Constraints:
- Unique (project_id, developer_id)
- Foreign keys with CASCADE delete
```

## 🧪 Testing Checklist

### Developer Testing
- [ ] Can browse projects
- [ ] Can open apply modal
- [ ] Form validation works
- [ ] Can submit application
- [ ] Success message appears
- [ ] Redirects to applications page
- [ ] Cannot apply twice to same project
- [ ] Can view all applications
- [ ] Status badges show correctly

### Client Testing
- [ ] Can view projects
- [ ] Can see applications count
- [ ] Can expand applications list
- [ ] Can see developer details
- [ ] Can accept application
- [ ] Can reject application
- [ ] Status updates immediately
- [ ] Cannot change status twice

### Edge Cases
- [ ] Empty cover letter rejected
- [ ] Zero/negative bid rejected
- [ ] Zero/negative delivery time rejected
- [ ] Duplicate application prevented
- [ ] Unauthorized access blocked
- [ ] Invalid project ID handled
- [ ] Network errors handled

## 🚨 Error Handling

### Frontend
- Form validation errors
- API request failures
- Network errors
- Duplicate application attempts
- User-friendly alert messages

### Backend
- Invalid input validation
- Duplicate application check
- User not found
- Project not found
- Unauthorized access
- Database errors

## 🎯 Success Criteria

✅ Developers can apply to projects  
✅ Applications saved in database  
✅ Clients can view applications  
✅ Clients can accept/reject  
✅ Developers can track applications  
✅ Fully connected frontend + backend  
✅ Clean, professional UI  
✅ Real-time updates  
✅ Proper validation  
✅ Role-based security  

## 📞 Support

For issues or questions:
1. Check this documentation
2. Review API endpoints
3. Check browser console for errors
4. Check backend logs

---

**Status: ✅ PRODUCTION READY**

Complete working system with full frontend and backend integration.
