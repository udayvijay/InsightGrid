import { createContext, useContext, useState, useEffect } from 'react';
import { fetchMockData } from '../services/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );

  const [currentUser, setCurrentUser] = useState({
    name: 'Uday Admin',
    role: 'Admin', // Default to Admin for testing. Can be changed to 'User'.
  });

  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Handle Theme Persistence
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Switch role for testing
  const toggleRole = () => {
    setCurrentUser(prev => ({
      ...prev,
      role: prev.role === 'Admin' ? 'User' : 'Admin'
    }));
  };

  const updateCurrentUser = (data) => {
    setCurrentUser(prev => ({
      ...prev,
      ...data
    }));
  };

  // Fetch initial data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchMockData();
        setDashboardData(data);
      } catch (error) {
        console.error("Failed to fetch mock data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // CRUD Operations for Users
  const addUser = (newUser) => {
    setDashboardData(prev => ({
      ...prev,
      users: [...prev.users, { ...newUser, id: Date.now() }]
    }));
  };

  const updateUser = (updatedUser) => {
    setDashboardData(prev => ({
      ...prev,
      users: prev.users.map(u => u.id === updatedUser.id ? updatedUser : u)
    }));
  };

  const deleteUser = (id) => {
    setDashboardData(prev => ({
      ...prev,
      users: prev.users.filter(u => u.id !== id)
    }));
  };

  const bulkDeleteUsers = (ids) => {
    setDashboardData(prev => ({
      ...prev,
      users: prev.users.filter(u => !ids.includes(u.id))
    }));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      currentUser,
      updateCurrentUser,
      toggleRole,
      dashboardData,
      isLoading,
      addUser,
      updateUser,
      deleteUser,
      bulkDeleteUsers
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
