import { useAuth } from '@/contexts/AuthContext';

// Admin email - UPDATE THIS WITH YOUR ACTUAL ADMIN EMAIL
export const ADMIN_EMAIL = '2024.vaibhavk@isu.ac.in';

export function useAdminAuth() {
  const { user, loading } = useAuth();
  
  const isAdmin = user?.email === ADMIN_EMAIL;
  const isAuthenticated = !!user;
  
  // Debug logging
  console.log('🔍 Admin Debug:', {
    userEmail: user?.email,
    adminEmail: ADMIN_EMAIL,
    isAdmin,
    emailMatch: user?.email === ADMIN_EMAIL
  });
  
  return {
    user,
    loading,
    isAdmin,
    isAuthenticated,
    adminEmail: ADMIN_EMAIL
  };
}

export function requireAdmin(user: any): boolean {
  return user?.email === ADMIN_EMAIL;
}
