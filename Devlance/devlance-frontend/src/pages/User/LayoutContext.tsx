import React, { createContext, useContext, useState, ReactNode } from 'react';

// ========== TYPES ==========
interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
}

interface LayoutContextType {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  currentUser: User;
}

interface LayoutProviderProps {
  children: ReactNode;
}

// ========== CONTEXT ==========
const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

// ========== PROVIDER ==========
export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock user data - replace with actual user data from auth
  const currentUser: User = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "SJ"
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(prev => !prev);
  };

  const value: LayoutContextType = {
    sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
    currentUser
  };

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
};

// ========== CUSTOM HOOK ==========
export const useLayout = (): LayoutContextType => {
  const context = useContext(LayoutContext);
  
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  
  return context;
};

// ========== EXPORTS ==========
export type { User, LayoutContextType, LayoutProviderProps };
