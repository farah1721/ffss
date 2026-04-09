import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { userDashboardService } from '../services/api';

interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  role: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    const token = localStorage.getItem('token');
    
    console.log('🔍 UserContext: Checking token...', token ? 'Token exists' : 'NO TOKEN');
    
    if (!token) {
      console.warn('⚠️ UserContext: No token found, skipping user fetch');
      setLoading(false);
      return;
    }

    try {
      console.log('📡 UserContext: Fetching user profile from /api/user/profile');
      const response = await userDashboardService.getProfile();
      
      console.log('✅ UserContext: User data received:', response.data);
      console.log('👤 Name:', response.data.name);
      console.log('📧 Email:', response.data.email);
      console.log('🎭 Role:', response.data.role);
      
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
      window.dispatchEvent(new Event('userChanged'));
      
      console.log('💾 UserContext: User saved to state and localStorage');
    } catch (error) {
      console.error('❌ UserContext: Error fetching user profile:', error);
      console.error('Error details:', (error as any)?.response?.data);
      
      if ((error as any)?.response?.status === 401) {
        console.warn('🚫 UserContext: 401 Unauthorized - Clearing token');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      }
    } finally {
      setLoading(false);
      console.log('🏁 UserContext: Loading complete');
    }
  };

  const refreshUser = async () => {
    await fetchUser();
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    console.log('⏳ UserContext: Still loading user data...');
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontSize: '1.2rem'
      }}>
        Loading user data...
      </div>
    );
  }

  return (
    <UserContext.Provider value={{ user, setUser, loading, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export default UserContext;
