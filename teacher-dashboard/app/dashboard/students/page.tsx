"use client";

import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal, User, Trash2, Edit2 } from 'lucide-react';

export default function StudentsPage() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Sana Ahmed', email: 'sana@example.com', course: 'Next.js Mastery', status: 'Active' },
    { id: 2, name: 'Ali Raza', email: 'ali@example.com', course: 'UI/UX Design', status: 'Active' },
    { id: 3, name: 'Fatima Noor', email: 'fatima@example.com', course: 'React Pro', status: 'Inactive' },
  ]);
  
  const [search, setSearch] = useState('');

  // Delete student function
  const deleteStudent = (id: number) => {
    setStudents(students.filter(s => s.id !== id));
  };

  // Filter logic
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Student Management</h2>
          <p className="text-slate-500 text-sm">Manage your enrolled students.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={18} /> Add New Student
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-3 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-blue-500 transition"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">Student</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">Email</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">Course</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">Status</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs uppercase">
                    {student.name.charAt(0)}
                  </div>
                  <span className="font-medium text-slate-800">{student.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500 text-sm">{student.email}</td>
                <td className="px-6 py-4 text-slate-700 text-sm">{student.course}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${student.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <button className="text-slate-400 hover:text-blue-600"><Edit2 size={18} /></button>
                    <button 
                      onClick={() => deleteStudent(student.id)}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}