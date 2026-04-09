import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ChatAssistant from './components/ChatAssistant/ChatAssistant';
import './styles/global.css';

// ================= ROLE SELECTION =================
const RoleSelection = lazy(() => import('./pages/RoleSelection/RoleSelection'));

// ================= CLIENT PORTAL =================
const ClientLayout = lazy(() => import('./pages/Client/ClientLayout'));
const ClientDashboard = lazy(() => import('./pages/Client/pages/ClientDashboard'));
const ClientProjects = lazy(() => import('./pages/Client/pages/ClientProjects'));
const ClientProfile = lazy(() => import('./pages/Client/pages/ClientProfile'));
const ClientMessages = lazy(() => import('./pages/Client/pages/ClientMessages'));
const PostProject = lazy(() => import('./pages/Client/pages/PostProject'));
const FindDevelopers = lazy(() => import('./pages/Client/pages/FindDevelopers'));
const ClientPayments = lazy(() => import('./pages/Client/pages/ClientPayments'));
const ClientProjectDetails = lazy(() => import('./pages/Client/pages/ProjectDetails'));

// ================= DEVELOPER PORTAL =================
const DeveloperLayout = lazy(() => import('./pages/Developer/DeveloperLayout'));
const DeveloperDashboard = lazy(() => import('./pages/Developer/pages/DeveloperDashboard'));
const BrowseProjects = lazy(() => import('./pages/Developer/pages/BrowseProjects'));
const MyApplications = lazy(() => import('./pages/Developer/pages/MyApplications'));
const DeveloperMyWork = lazy(() => import('./pages/Developer/pages/DeveloperMyWork'));
const DeveloperProfile = lazy(() => import('./pages/Developer/pages/DeveloperProfile'));
const DeveloperEarnings = lazy(() => import('./pages/Developer/pages/DeveloperEarnings'));
const DeveloperMessages = lazy(() => import('./pages/Developer/pages/DeveloperMessages'));

// ================= PUBLIC PAGES =================
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Services = lazy(() => import('./pages/Services/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio/Portfolio'));
const Pricing = lazy(() => import('./pages/Pricing/Pricing'));
const Blog = lazy(() => import('./pages/Blog/Blog'));
const BlogPost = lazy(() => import('./pages/Blog/BlogPost'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

const Login = lazy(() => import('./pages/Auth/Login'));
const SignUp = lazy(() => import('./pages/Auth/SignUp'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));

// ================= USER PANEL (MODERN) =================
const UserLayout = lazy(() => import('./pages/User/UserLayout'));
const UserDashboardPage = lazy(() => import('./pages/User/UserDashboard'));
const UserProjectsPage = lazy(() => import('./pages/User/UserProjects'));
const UserMessagesPage = lazy(() => import('./pages/User/UserMessages'));
const UserTransactionsPage = lazy(() => import('./pages/User/UserTransactions'));
const UserSupportPage = lazy(() => import('./pages/User/UserSupport'));
const UserProfilePage = lazy(() => import('./pages/User/UserProfile'));
const MyWork = lazy(() => import('./pages/User/MyWork'));

// ================= USER DASHBOARD =================
const UserDashboardLayout = lazy(() => import('./pages/UserDashboard/UserDashboardLayout'));
const UserDashboardHome = lazy(() => import('./pages/UserDashboard/UserDashboardHome'));
const MyProjects = lazy(() => import('./pages/UserDashboard/MyProjects'));
const SavedProjects = lazy(() => import('./pages/UserDashboard/SavedProjects'));
const ProgressTracking = lazy(() => import('./pages/UserDashboard/ProgressTracking'));
const UserProjectDetails = lazy(() => import('./pages/UserDashboard/ProjectDetails'));
const Files = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Files })));
const Messages = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Messages })));
const Notifications = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Notifications })));
const Activity = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Activity })));
const Profile = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Profile })));
const Settings = lazy(() => import('./pages/UserDashboard/AllPages').then(m => ({ default: m.Settings })));

// ================= LEGAL =================
const FAQ = lazy(() => import('./pages/Legal/FAQ').then(m => ({ default: m.FAQ })));
const Privacy = lazy(() => import('./pages/Legal/FAQ').then(m => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Legal/FAQ').then(m => ({ default: m.Terms })));

// ================= ADMIN CORE =================
const AdminRoute = lazy(() => import('./components/Admin/AdminRoute'));
const AdminLayout = lazy(() => import('./pages/Admin/AdminLayout'));
const DashboardPage = lazy(() => import('./pages/Admin/Dashboard/Dashboard'));

// ================= ADMIN MODULES =================
const AdminUsers = lazy(() => import('./pages/Admin/Users/AdminUsers'));
const AdminProjects = lazy(() => import('./pages/Admin/Projects/AdminProjects'));
const AdminBlog = lazy(() => import('./pages/Admin/Blog/AdminBlog'));
const AdminMessages = lazy(() => import('./pages/Admin/Messages/AdminMessages'));
const AdminChatLeads = lazy(() => import('./pages/Admin/ChatLeads/AdminChatLeads'));
const AdminTransactions = lazy(() => import('./pages/Admin/Transactions/AdminTransactions'));
const AdminReports = lazy(() => import('./pages/Admin/Reports/AdminReports'));
const AdminLogs = lazy(() => import('./pages/Admin/Logs/AdminLogs'));
const AdminTickets = lazy(() => import('./pages/Admin/Tickets/AdminTickets'));
const AdminSettings = lazy(() => import('./pages/Admin/Settings/AdminSettings'));
const AdminAIMonitoring = lazy(() => import('./pages/Admin/AIMonitoring/AdminAIMonitoring'));

// ================= LAYOUT WRAPPER =================
const LayoutWrapper = ({ children }: any) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isUserPanel = location.pathname.startsWith('/user');
  const isClient = location.pathname.startsWith('/client');
  const isDeveloper = location.pathname.startsWith('/developer');

  return (
      <>
        {!isAdmin && !isUserPanel && !isClient && !isDeveloper && <Header />}

        <main style={{ paddingTop: (isAdmin || isUserPanel || isClient || isDeveloper) ? '0' : '70px' }}>
          {children}
        </main>

        {!isAdmin && !isUserPanel && !isClient && !isDeveloper && <ChatAssistant />}
        {!isAdmin && !isUserPanel && !isClient && !isDeveloper && <Footer />}
      </>
  );
};

// ================= APP =================
function App() {
  return (
      <Router>
        <LayoutWrapper>
          <Suspense
              fallback={
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: '60vh'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem' }}>⚡</div>
                    <div>Loading...</div>
                  </div>
                </div>
              }
          >
            <Routes>

              {/* PUBLIC */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* ROLE SELECTION */}
              <Route path="/role-selection" element={<RoleSelection />} />

              {/* CLIENT PORTAL */}
              <Route path="/client" element={<ClientLayout />}>
                <Route path="dashboard" element={<ClientDashboard />} />
                <Route path="projects" element={<ClientProjects />} />
                <Route path="projects/create" element={<PostProject />} />
                <Route path="projects/:id" element={<ClientProjectDetails />} />
                <Route path="developers" element={<FindDevelopers />} />
                <Route path="payments" element={<ClientPayments />} />
                <Route path="messages" element={<ClientMessages />} />
                <Route path="profile" element={<ClientProfile />} />
              </Route>

              {/* DEVELOPER PORTAL */}
              <Route path="/developer" element={<DeveloperLayout />}>
                <Route path="dashboard" element={<DeveloperDashboard />} />
                <Route path="browse" element={<BrowseProjects />} />
                <Route path="my-work" element={<DeveloperMyWork />} />
                <Route path="applications" element={<MyApplications />} />
                <Route path="messages" element={<DeveloperMessages />} />
                <Route path="earnings" element={<DeveloperEarnings />} />
                <Route path="profile" element={<DeveloperProfile />} />
              </Route>

              {/* USER PANEL (MODERN DASHBOARD) */}
              <Route path="/user" element={<UserLayout />}>
                <Route path="dashboard" element={<UserDashboardPage />} />
                <Route path="projects" element={<UserProjectsPage />} />
                <Route path="work" element={<MyWork />} />
                <Route path="messages" element={<UserMessagesPage />} />
                <Route path="support" element={<UserSupportPage />} />
                <Route path="transactions" element={<UserTransactionsPage />} />
                <Route path="profile" element={<UserProfilePage />} />
              </Route>

              {/* USER DASHBOARD */}
              <Route path="/user-dashboard" element={<UserDashboardLayout />}>
                <Route index element={<UserDashboardHome />} />
                <Route path="projects" element={<MyProjects />} />
                <Route path="projects/:id" element={<UserProjectDetails />} />
                <Route path="saved" element={<SavedProjects />} />
                <Route path="progress" element={<ProgressTracking />} />
                <Route path="files" element={<Files />} />
                <Route path="messages" element={<Messages />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="activity" element={<Activity />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* LEGAL */}
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />

              {/* ADMIN BASE LAYOUT */}
              <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminLayout />
                    </AdminRoute>
                  }
              >

                {/* default admin dashboard */}
                <Route index element={<DashboardPage />} />

                {/* pages */}
                <Route path="users" element={<AdminUsers />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="blog" element={<AdminBlog />} />
                <Route path="messages" element={<AdminMessages />} />
                <Route path="chat-leads" element={<AdminChatLeads />} />
                <Route path="transactions" element={<AdminTransactions />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="logs" element={<AdminLogs />} />
                <Route path="tickets" element={<AdminTickets />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="ai-monitoring" element={<AdminAIMonitoring />} />

              </Route>

            </Routes>
          </Suspense>
        </LayoutWrapper>
      </Router>
  );
}

export default App;