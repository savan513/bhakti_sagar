// Simple authentication for admin panel
// In production, replace with proper authentication system

// Load environment variables in development
if (process.env.NODE_ENV !== 'production') {
  try {
    require('dotenv').config({ path: '.env.local' });
  } catch (error) {
    // dotenv might not be available in all environments
  }
}

export interface AdminUser {
  username: string;
  isAuthenticated: boolean;
}

// Get credentials from environment variables (server-side only)
export function getAdminCredentials() {
  const credentials = {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  };
  
  // Debug logging (remove in production)
  console.log('Environment check:', {
    NODE_ENV: process.env.NODE_ENV,
    ADMIN_USERNAME: process.env.ADMIN_USERNAME ? '***set***' : 'not set',
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ? '***set***' : 'not set'
  });
  
  return credentials;
}

export function validateAdminCredentials(username: string, password: string): boolean {
  const credentials = getAdminCredentials();
  return username === credentials.username && password === credentials.password;
}

// Simple session management using localStorage (client-side only)
export function setAdminSession(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('admin_authenticated', 'true');
    localStorage.setItem('admin_login_time', Date.now().toString());
  }
}

export function clearAdminSession(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_login_time');
  }
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  
  const isAuth = localStorage.getItem('admin_authenticated') === 'true';
  const loginTime = localStorage.getItem('admin_login_time');
  
  if (!isAuth || !loginTime) {
    return false;
  }
  
  // Session expires after 24 hours
  const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
  const isSessionValid = Date.now() - parseInt(loginTime) < sessionDuration;
  
  if (!isSessionValid) {
    clearAdminSession();
    return false;
  }
  
  return true;
} 