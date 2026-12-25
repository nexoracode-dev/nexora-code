import { useAuth } from './use-auth';
import { useTheme } from '@/components/ThemeProvider';
import { useEffect } from 'react';

export type UserRole = 'admin' | 'volunteer' | 'organization' | null;

export interface RoleThemeContext {
  userRole: UserRole;
  isStudentTheme: boolean;
  isAdminTheme: boolean;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export function useRoleTheme(): RoleThemeContext {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  const userRole = user?.role as UserRole || null;
  const isStudentTheme = userRole === 'volunteer'; // volunteer users get student theme
  const isAdminTheme = userRole === 'admin';

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Remove any existing role theme classes
    root.classList.remove('student-theme', 'admin-theme');
    
    // Apply role-based theme class
    if (isStudentTheme) {
      root.classList.add('student-theme');
    } else if (isAdminTheme) {
      // Admin theme uses the default CSS variables (no additional class needed)
      root.classList.add('admin-theme');
    }
  }, [userRole, isStudentTheme, isAdminTheme]);

  return {
    userRole,
    isStudentTheme,
    isAdminTheme,
    theme,
    setTheme,
  };
}

// Helper function to get theme-specific CSS classes
export function getThemeClasses(userRole: UserRole, additionalClasses = ''): string {
  const baseClasses = additionalClasses;
  
  if (userRole === 'volunteer') { // volunteers get student theme
    return `${baseClasses} student-card-hover`.trim();
  } else if (userRole === 'admin') {
    return `${baseClasses} admin-card-hover`.trim();
  }
  
  return baseClasses;
}

// Helper function to get gradient background classes for student theme
export function getStudentGradientClasses(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-gradient-bg';
  }
  return '';
}

// Helper function to get primary gradient classes for student theme
export function getStudentPrimaryGradient(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-primary-gradient';
  }
  return 'bg-primary';
}

// Helper function to get accent gradient classes for student theme
export function getStudentAccentGradient(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-accent-gradient';
  }
  return 'bg-accent';
}

// Helper function to get gradient background classes for admin theme
export function getAdminGradientClasses(userRole: UserRole): string {
  if (userRole === 'admin') {
    return 'admin-gradient-bg';
  }
  return '';
}

// Helper function to get primary gradient classes for admin theme
export function getAdminPrimaryGradient(userRole: UserRole): string {
  if (userRole === 'admin') {
    return 'admin-primary-gradient';
  }
  return 'bg-primary';
}

// Helper function to get accent gradient classes for admin theme
export function getAdminAccentGradient(userRole: UserRole): string {
  if (userRole === 'admin') {
    return 'admin-accent-gradient';
  }
  return 'bg-accent';
}

// Helper function to get header gradient classes for admin theme
export function getAdminHeaderGradient(userRole: UserRole): string {
  if (userRole === 'admin') {
    return 'admin-header-gradient';
  }
  return 'bg-primary';
}

// Universal gradient background helper
export function getRoleGradientClasses(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-gradient-bg';
  } else if (userRole === 'admin') {
    return 'admin-gradient-bg';
  }
  return '';
}

// Universal primary gradient helper
export function getRolePrimaryGradient(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-primary-gradient';
  } else if (userRole === 'admin') {
    return 'admin-primary-gradient';
  }
  return 'bg-primary';
}

// Universal accent gradient helper
export function getRoleAccentGradient(userRole: UserRole): string {
  if (userRole === 'volunteer') { // volunteers get student theme
    return 'student-accent-gradient';
  } else if (userRole === 'admin') {
    return 'admin-accent-gradient';
  }
  return 'bg-accent';
}