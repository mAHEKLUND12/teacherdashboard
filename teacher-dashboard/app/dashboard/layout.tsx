"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, BookOpen, FileQuestion, UserCircle, Bell, Menu, X } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true); // Sidebar toggle state
  const pathname = usePathname();

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
    { name: 'Students', icon: <Users size={20} />, href: '/dashboard/students' },
    { name: 'Courses', icon: <BookOpen size={20} />, href: '/dashboard/courses' },
    { name: 'Quizzes', icon: <FileQuestion size={20} />, href: '/dashboard/quizzes' },
    { name: 'Profile', icon: <UserCircle size={20} />, href: '/dashboard/profile' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar - Toggleable */}
      {isOpen && (
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
          <div className="p-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">TeacherPortal</h1>
            <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-500">
              <X size={20} />
            </button>
          </div>
          
          <nav className="flex-1 px-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {item.icon} {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-blue-600 transition-colors">
              <Menu size={24} />
            </button>
            <span className="text-sm font-bold text-slate-700">
              {menuItems.find(i => i.href === pathname)?.name || 'Dashboard'}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <Bell size={20} className="text-slate-400 cursor-pointer hover:text-blue-600" />
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">M</div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}