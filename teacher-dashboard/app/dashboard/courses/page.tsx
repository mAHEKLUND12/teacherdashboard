"use client";

import React, { useState } from 'react';
import { Plus, Search, BookOpen, Trash2, Edit, Filter, MoreVertical } from 'lucide-react';

export default function CoursesPage() {
  const [courses] = useState([
    { id: 1, title: 'Next.js 15 Masterclass', students: 45, level: 'Advanced', status: 'Active' },
    { id: 2, title: 'React Fundamentals', students: 30, level: 'Beginner', status: 'Active' },
    { id: 3, title: 'Tailwind CSS UI', students: 50, level: 'Intermediate', status: 'Draft' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Courses</h2>
          <p className="text-slate-500 text-sm">Track your curriculum and students.</p>
        </div>
        
        {/* Options Section */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Search..." className="outline-none text-sm w-32" />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Filter size={18} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            <Plus size={18} /> New
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition">
                <BookOpen size={24} />
              </div>
              <div className="flex gap-1">
                <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><Edit size={16} /></button>
                <button className="p-2 hover:bg-red-50 rounded-full text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
            
            <h3 className="font-bold text-slate-800 text-lg">{course.title}</h3>
            
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-md text-slate-600">{course.level}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase ${course.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                {course.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}