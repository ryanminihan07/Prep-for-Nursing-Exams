import { useState, useEffect } from "react";

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin';
}

export function useAdminAuth() {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for admin session
    const adminSession = localStorage.getItem('adminSession');
    const adminUserData = localStorage.getItem('adminUser');
    
    if (adminSession === 'true' && adminUserData) {
      try {
        const user = JSON.parse(adminUserData);
        setAdminUser(user);
      } catch (error) {
        console.error('Error parsing admin user data:', error);
        localStorage.removeItem('adminSession');
        localStorage.removeItem('adminUser');
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = (credentials: { username: string; password: string }) => {
    // Simple bypass for admin access
    if (credentials.username === "admin" && credentials.password === "admin123") {
      const user: AdminUser = {
        id: 'admin-1',
        email: 'admin@prepfornursingexams.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin'
      };
      
      localStorage.setItem('adminSession', 'true');
      localStorage.setItem('adminUser', JSON.stringify(user));
      setAdminUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('adminSession');
    localStorage.removeItem('adminUser');
    setAdminUser(null);
  };

  return {
    adminUser,
    isLoading,
    isAdmin: !!adminUser,
    login,
    logout
  };
}