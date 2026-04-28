'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { clearAdminSession } from '@/lib/auth';
import {
  LayoutDashboard,
  FileText,
  Plus,
  LogOut,
  Home,
  Settings,
  Tag,
  Music,
  Users
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLanguage();

  const handleLogout = () => {
    clearAdminSession();
    router.push('/admin/login');
  };

  const navItems = [
    {
      href: '/admin',
      label: t.dashboard,
      icon: LayoutDashboard,
      active: pathname === '/admin'
    },
    {
      href: '/admin/create',
      label: t.newContent,
      icon: Plus,
      active: pathname === '/admin/create'
    },
    {
      href: '/admin/content',
      label: t.allContent,
      icon: FileText,
      active: pathname === '/admin/content'
    },
    {
      href: '/admin/categories',
      label: t.categoryManagement,
      icon: Tag,
      active: pathname === '/admin/categories'
    },
    {
      href: '/admin/aarti',
      label: 'Aarti Management',
      icon: Music,
      active: pathname.startsWith('/admin/aarti')
    },
    {
      href: '/admin/users',
      label: 'User Management',
      icon: Users,
      active: pathname === '/admin/users'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin" className="text-xl font-bold text-gray-900 font-hindi">
                {t.adminPanel}
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href="/"
                className="flex items-center space-x-1 text-gray-600 hover:text-primary-600 transition-colors"
              >
                <Home className="h-4 w-4" />
                <span className="text-sm">{t.viewWebsite}</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{t.loggedInAs}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm">{t.logout}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-white shadow-sm min-h-screen border-r">
          <div className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${item.active
                      ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600'
                      : 'text-gray-700 hover:bg-gray-100'
                      }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
} 