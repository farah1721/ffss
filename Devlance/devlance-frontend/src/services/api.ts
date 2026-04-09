import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  signup: (data: { username: string; email: string; password: string }) =>
    api.post('/auth/signup', data),
  login: (data: { username: string; password: string }) =>
    api.post('/auth/login', data),
  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, newPassword: string) =>
    api.post('/auth/reset-password', { token, newPassword }),
};

export const blogService = {
  getAll: () => api.get('/blog-posts'),
  getById: (id: number) => api.get(`/blog-posts/${id}`),
  create: (data: any) => api.post('/blog-posts', data),
  update: (id: number, data: any) => api.put(`/blog-posts/${id}`, data),
  delete: (id: number) => api.delete(`/blog-posts/${id}`),
};

export const projectService = {
  getAll: () => api.get('/admin/projects'),
  getById: (id: number) => api.get(`/admin/projects/${id}`),
  create: (data: any) => api.post('/admin/projects', data),
  update: (id: number, data: any) => api.put(`/admin/projects/${id}`, data),
  delete: (id: number) => api.delete(`/admin/projects/${id}`),
  updateStatus: (id: number, status: string) => {
    const backendStatus = status === 'Active' ? 'ACTIVE' : 'INACTIVE';
    return api.patch(`/admin/projects/${id}/status`, { status: backendStatus });
  },
  updateProgress: (id: number, progress: number) => {
    return api.patch(`/projects/${id}/progress`, { progress });
  },
};

export const contactService = {
  submit: (data: any) => api.post('/contact', data),
  getAll: () => api.get('/contact'),
  getById: (id: number) => api.get(`/contact/${id}`),
  update: (id: number, data: any) => api.put(`/contact/${id}`, data),
  markAsRead: (id: number) => api.put(`/contact/${id}/read`),
  delete: (id: number) => api.delete(`/contact/${id}`),
};

export const chatLeadService = {
  submit: (data: any) => api.post('/chat-leads', data),
  getAll: () => api.get('/chat-leads'),
  getById: (id: number) => api.get(`/chat-leads/${id}`),
  getMessages: (leadId: number) => api.get(`/chat-leads/${leadId}/messages`),
  sendMessage: (data: { leadId: number; content: string; sender: string }) =>
    api.post('/chat-leads/messages', data),
  updateStatus: (id: number, status: string) =>
    api.patch(`/chat-leads/${id}/status`, { status }),
  update: (id: number, data: any) => api.put(`/chat-leads/${id}`, data),
  delete: (id: number) => api.delete(`/chat-leads/${id}`),
};

export const userService = {
  getAll: () => api.get('/admin/users'),
  getById: (id: number) => api.get(`/admin/users/${id}`),
  create: (data: any) => api.post('/admin/users', data),
  update: (id: number, data: any) => api.put(`/admin/users/${id}`, data),
  updateRole: (id: number, role: string) => api.patch(`/admin/users/${id}/role`, { role }),
  updateStatus: (id: number, status: string) => {
    const backendStatus = status === 'Active' ? 'ACTIVE' : 'BANNED';
    return api.patch(`/admin/users/${id}/status`, { status: backendStatus });
  },
  delete: (id: number) => api.delete(`/admin/users/${id}`),
};

export const activityService = {
  getAll: () => api.get('/admin/activity-logs'),
  getRecent: (limit: number = 20) => api.get(`/admin/activity-logs/recent?limit=${limit}`),
};

export const dashboardService = {
  getStats: () => api.get('/admin/dashboard/stats'),
};

export const reportsService = {
  getSummary: (range: string) => api.get(`/admin/reports/summary?range=${range}`),
  getUserGrowth: (range: string) => api.get(`/admin/reports/user-growth?range=${range}`),
  getProjectsStats: (range: string) => api.get(`/admin/reports/projects-stats?range=${range}`),
  getMessagesActivity: (range: string) => api.get(`/admin/reports/messages-activity?range=${range}`),
  getLeadsDistribution: () => api.get('/admin/reports/leads-distribution'),
  getTopUsers: () => api.get('/admin/reports/top-users'),
  getRecentActivities: () => api.get('/admin/reports/recent-activities'),
};

export const supportService = {
  getAllTickets: () => api.get('/support/tickets'),
  getTicketById: (id: number) => api.get(`/support/tickets/${id}`),
  getMessages: (ticketId: number) => api.get(`/support/tickets/${ticketId}/messages`),
  sendMessage: (data: { ticketId: number; content: string; sender: string }) =>
    api.post('/support/messages', data),
  updateStatus: (id: number, status: string) =>
    api.patch(`/support/tickets/${id}/status`, { status }),
  updatePriority: (id: number, priority: string) =>
    api.patch(`/support/tickets/${id}/priority`, { priority }),
  createTicket: (data: any) => api.post('/support/tickets', data),
  deleteTicket: (id: number) => api.delete(`/support/tickets/${id}`),
};

export const userDashboardService = {
  getStats: () => api.get('/user/dashboard/stats'),
  getProjects: () => api.get('/user/projects'),
  getProjectById: (id: number) => api.get(`/user/projects/${id}`),
  createProject: (data: any) => api.post('/user/projects', data),
  updateProject: (id: number, data: any) => api.put(`/user/projects/${id}`, data),
  deleteProject: (id: number) => api.delete(`/user/projects/${id}`),
  updateStatus: (id: number, status: string) => api.patch(`/user/projects/${id}/status`, { status }),
  updateProgress: (id: number, progress: number) => api.patch(`/user/projects/${id}/progress`, { progress }),
  
  getSavedProjects: () => api.get('/user/saved-projects'),
  saveProject: (projectId: number) => api.post(`/user/saved-projects/${projectId}`),
  unsaveProject: (projectId: number) => api.delete(`/user/saved-projects/${projectId}`),
  
  getProjectFiles: (projectId: number) => api.get(`/user/projects/${projectId}/files`),
  uploadFile: (projectId: number, data: any) => api.post(`/user/projects/${projectId}/files`, data),
  deleteFile: (fileId: number) => api.delete(`/user/files/${fileId}`),
  
  getProjectComments: (projectId: number) => api.get(`/user/projects/${projectId}/comments`),
  addComment: (projectId: number, content: string) => api.post(`/user/projects/${projectId}/comments`, { content }),
  
  getNotifications: () => api.get('/user/notifications'),
  markNotificationAsRead: (id: number) => api.patch(`/user/notifications/${id}/read`),
  deleteNotification: (id: number) => api.delete(`/user/notifications/${id}`),
  
  getUserActivity: () => api.get('/user/activity'),
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: any) => api.put('/user/profile', data),
};

export const applicationService = {
  create: (data: { projectId: number; coverLetter: string; bidAmount: number; deliveryTime: number }) =>
    api.post('/applications', data),
  getDeveloperApplications: () => api.get('/applications/developer'),
  getProjectApplications: (projectId: number) => api.get(`/applications/project/${projectId}`),
  getClientApplications: () => api.get('/applications/client'),
  updateStatus: (id: number, status: string) => api.patch(`/applications/${id}/status`, { status }),
};

export const messageService = {
  sendMessage: (data: { receiverId: number; projectId: number; content: string }) =>
    api.post('/messages', data),
  getProjectMessages: (projectId: number) => api.get(`/messages/${projectId}`),
  getConversations: () => api.get('/messages/conversations'),
};

export default api;

export const clientService = {
  getDashboardStats: () => api.get('/client/dashboard/stats'),
  getMyProjects: () => api.get('/client/projects'),
  getProjectById: (id: number) => api.get(`/client/projects/${id}`),
  createProject: (data: any) => api.post('/client/projects', data),
  updateProject: (id: number, data: any) => api.put(`/client/projects/${id}`, data),
  deleteProject: (id: number) => api.delete(`/client/projects/${id}`),
  getProjectApplications: (projectId: number) => api.get(`/client/projects/${projectId}/applications`),
  acceptApplication: (applicationId: number) => api.patch(`/client/applications/${applicationId}/accept`),
  rejectApplication: (applicationId: number) => api.patch(`/client/applications/${applicationId}/reject`),
  getTransactions: () => api.get('/client/transactions'),
  getDevelopers: () => api.get('/client/developers'),
};
