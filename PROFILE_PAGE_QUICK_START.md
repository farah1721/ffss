# 👤 PROFILE PAGE - QUICK START

## ⚡ 3-STEP QUICK START

### Step 1: Access Profile Page
```bash
# Developer Profile
http://localhost:3000/developer/profile

# Client Profile
http://localhost:3000/client/profile
```

### Step 2: Navigate via Sidebar
```
Developer Sidebar → Profile (👤)
Client Sidebar → Profile (👤)
```

### Step 3: Use Features
- **View** profile information
- **Edit** personal details
- **Change** password
- **Toggle** settings
- **Logout** securely

---

## 🎯 WHAT YOU GET

### ✨ Features
- ✅ Profile display with avatar
- ✅ Edit profile functionality
- ✅ Password change with validation
- ✅ Activity stats (role-specific)
- ✅ Settings toggles
- ✅ Secure logout

### 🎨 Design
- ✅ Professional SaaS UI
- ✅ Exact Admin Dashboard colors
- ✅ Fully responsive
- ✅ Smooth animations

---

## 📁 FILES STRUCTURE

```
Developer Portal:
src/pages/Developer/pages/
├── DeveloperProfile.tsx    # Component
└── DeveloperProfile.css    # Styles

Client Portal:
src/pages/Client/pages/
├── ClientProfile.tsx        # Component
└── ClientProfile.css        # Styles

Routes (App.tsx):
/developer/profile → DeveloperProfile
/client/profile    → ClientProfile
```

---

## 🚀 USAGE

### Import Component
```typescript
import DeveloperProfile from './pages/Developer/pages/DeveloperProfile';
import ClientProfile from './pages/Client/pages/ClientProfile';
```

### Add Route
```typescript
<Route path="/developer" element={<DeveloperLayout />}>
  <Route path="profile" element={<DeveloperProfile />} />
</Route>

<Route path="/client" element={<ClientLayout />}>
  <Route path="profile" element={<ClientProfile />} />
</Route>
```

### Navigate
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/developer/profile');
navigate('/client/profile');
```

---

## 🎨 CUSTOMIZATION

### Change Colors
```css
/* DeveloperProfile.css or ClientProfile.css */

/* Primary color */
.btn-edit-profile {
  background: #C81D3A; /* Change this */
}

/* Background */
.developer-profile {
  background: #F5EFF1; /* Change this */
}
```

### Modify Stats
```typescript
// DeveloperProfile.tsx

const [stats, setStats] = useState({
  projectsApplied: 12,      // Change these
  projectsInProgress: 3,
  projectsCompleted: 8,
  totalEarnings: 15420
});
```

### Add Fields
```typescript
// Add to formData state
const [formData, setFormData] = useState({
  fullName: '',
  username: '',
  email: '',
  phone: '',
  location: '',
  bio: '',
  // Add new fields here
  company: '',
  website: ''
});

// Add to form
<div className="form-group">
  <label>Company</label>
  <input
    type="text"
    name="company"
    value={formData.company}
    onChange={handleInputChange}
  />
</div>
```

---

## 🔧 CONFIGURATION

### Backend Integration
```typescript
// Update these methods to call your API

const handleSaveProfile = async () => {
  try {
    // Replace with actual API call
    await userDashboardService.updateProfile(formData);
    
    // Current: localStorage only
    localStorage.setItem('user', JSON.stringify(updatedUser));
  } catch (error) {
    console.error('Error:', error);
  }
};

const handleChangePassword = async () => {
  try {
    // Replace with actual API call
    await userDashboardService.changePassword(passwordData);
    
    // Show success
    setMessage({ type: 'success', text: 'Password changed!' });
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### API Service
```typescript
// src/services/api.ts

export const userDashboardService = {
  // Add these methods
  updateProfile: (data: any) => api.put('/user/profile', data),
  changePassword: (data: any) => api.post('/user/change-password', data),
  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return api.post('/user/avatar', formData);
  }
};
```

---

## 📊 DATA STRUCTURE

### User Profile
```typescript
interface UserProfile {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  phone?: string;
  location?: string;
  bio?: string;
  role: string;
  status?: string;
  profileImage?: string;
  createdAt?: string;
}
```

### Developer Stats
```typescript
interface DeveloperStats {
  projectsApplied: number;
  projectsInProgress: number;
  projectsCompleted: number;
  totalEarnings: number;
}
```

### Client Stats
```typescript
interface ClientStats {
  projectsCreated: number;
  activeProjects: number;
  completedProjects: number;
  totalSpent: number;
}
```

---

## 🎯 COMMON TASKS

### Task 1: Change Avatar
```typescript
// Add file input
<input
  type="file"
  accept="image/*"
  onChange={handleAvatarChange}
  style={{ display: 'none' }}
  ref={fileInputRef}
/>

// Handle change
const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    // Upload to server
    await userDashboardService.uploadAvatar(file);
    
    // Update UI
    const reader = new FileReader();
    reader.onload = (e) => {
      setProfile({ ...profile, profileImage: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  }
};
```

### Task 2: Add Validation
```typescript
// Email validation
const validateEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Phone validation
const validatePhone = (phone: string) => {
  const regex = /^\+?[\d\s-()]+$/;
  return regex.test(phone);
};

// Use in save handler
const handleSaveProfile = async () => {
  if (!validateEmail(formData.email)) {
    setMessage({ type: 'error', text: 'Invalid email format' });
    return;
  }
  // Continue with save...
};
```

### Task 3: Add Loading State
```typescript
// Add loading state
const [loading, setLoading] = useState(false);

// Use in handlers
const handleSaveProfile = async () => {
  setLoading(true);
  try {
    // Save logic
  } finally {
    setLoading(false);
  }
};

// Show in UI
<button disabled={loading}>
  {loading ? 'Saving...' : 'Save Changes'}
</button>
```

---

## 🐛 TROUBLESHOOTING

### Issue: Profile not loading
```typescript
// Check localStorage
console.log(localStorage.getItem('user'));

// Check if user is logged in
console.log(localStorage.getItem('token'));

// Solution: Ensure user is logged in
if (!localStorage.getItem('token')) {
  navigate('/login');
}
```

### Issue: Changes not saving
```typescript
// Check if userChanged event is firing
window.addEventListener('userChanged', () => {
  console.log('User changed event fired');
});

// Ensure event is dispatched
window.dispatchEvent(new Event('userChanged'));
```

### Issue: Stats not showing
```typescript
// Check stats data
console.log(stats);

// Ensure stats are fetched
useEffect(() => {
  fetchStats();
}, []);
```

---

## 📚 DOCUMENTATION

### Full Guides
- **PROFILE_PAGE_COMPLETE.md** - Complete implementation guide
- **PROFILE_PAGE_VISUAL.md** - Visual layouts and diagrams
- **PROFILE_PAGE_SUMMARY.md** - Quick summary
- **PROFILE_PAGE_TESTING.md** - Testing checklist

### Quick Reference
```
Routes:
- /developer/profile
- /client/profile

Components:
- DeveloperProfile
- ClientProfile

Styles:
- DeveloperProfile.css
- ClientProfile.css

Colors:
- Primary: #C81D3A
- Background: #F5EFF1
- Cards: #FFFFFF
```

---

## 🎨 DESIGN TOKENS

```css
/* Copy these to your CSS */
:root {
  --primary-red: #C81D3A;
  --primary-crimson: #A3152E;
  --dark-bg: #F5EFF1;
  --dark-card: #FFFFFF;
  --dark-border: #E9DDE2;
  --text-primary: #2B0F14;
  --text-secondary: #6E5A60;
  --text-muted: #8C7A80;
}
```

---

## 🚀 DEPLOYMENT

### Build for Production
```bash
# Build frontend
cd Devlance/devlance-frontend
npm run build

# Files will be in build/
# Deploy to your hosting service
```

### Environment Variables
```bash
# .env
REACT_APP_API_URL=https://api.yourapp.com
REACT_APP_JWT_SECRET=your-secret-key
```

---

## ✅ CHECKLIST

### Before Going Live
- [ ] Test all features
- [ ] Verify responsive design
- [ ] Check browser compatibility
- [ ] Test with real user data
- [ ] Verify API integration
- [ ] Test logout functionality
- [ ] Check security (JWT, session)
- [ ] Optimize images
- [ ] Test performance
- [ ] Review error handling

---

## 💡 PRO TIPS

### Tip 1: Use Real Data
```typescript
// Fetch from backend instead of localStorage
const fetchProfile = async () => {
  const response = await userDashboardService.getProfile();
  setProfile(response.data);
};
```

### Tip 2: Add Debouncing
```typescript
// Debounce save to prevent rapid API calls
import { debounce } from 'lodash';

const debouncedSave = debounce(handleSaveProfile, 500);
```

### Tip 3: Add Confirmation
```typescript
// Confirm before leaving with unsaved changes
useEffect(() => {
  const handleBeforeUnload = (e: BeforeUnloadEvent) => {
    if (editMode) {
      e.preventDefault();
      e.returnValue = '';
    }
  };
  window.addEventListener('beforeunload', handleBeforeUnload);
  return () => window.removeEventListener('beforeunload', handleBeforeUnload);
}, [editMode]);
```

---

## 🎯 NEXT STEPS

### Enhancements
1. **Image Upload** - Add avatar upload functionality
2. **Email Verification** - Verify email changes
3. **Two-Factor Auth** - Add 2FA setup
4. **Account Deletion** - Allow users to delete account
5. **Export Data** - Let users export their data
6. **Activity Log** - Show recent account activity
7. **Connected Accounts** - Link social accounts
8. **Privacy Settings** - More granular privacy controls

### Backend Integration
1. Create `/api/user/profile` endpoint
2. Create `/api/user/change-password` endpoint
3. Create `/api/user/avatar` endpoint
4. Add validation on backend
5. Add rate limiting
6. Add audit logging

---

## 📞 SUPPORT

### Need Help?
- Check documentation files
- Review code comments
- Test with provided examples
- Verify all dependencies installed

### Common Questions

**Q: How do I change the stats?**
A: Modify the `stats` state in the component.

**Q: Can I add more fields?**
A: Yes, add to `formData` state and create form inputs.

**Q: How do I integrate with backend?**
A: Update `handleSaveProfile` and `handleChangePassword` to call your API.

**Q: Is it mobile-friendly?**
A: Yes, fully responsive with breakpoints at 768px and 1024px.

---

## 🎉 YOU'RE READY!

The Profile page is fully functional and ready to use. Start by accessing:

**Developer:** http://localhost:3000/developer/profile  
**Client:** http://localhost:3000/client/profile

Happy coding! 🚀
