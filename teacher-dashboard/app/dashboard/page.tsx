// app/dashboard/page.tsx
import React from 'react';
import { Users, BookOpen, CheckCircle, Clock } from 'lucide-react';

// StatCard Component: Ye chote boxes (stats) ke liye hai
const StatCard = ({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Heading Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-500">Welcome back, here is your teaching summary.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="156" icon={<Users className="text-blue-600" size={24} />} color="bg-blue-50" />
        <StatCard title="Active Courses" value="12" icon={<BookOpen className="text-emerald-600" size={24} />} color="bg-emerald-50" />
        <StatCard title="Quizzes Done" value="48" icon={<CheckCircle className="text-orange-600" size={24} />} color="bg-orange-50" />
        <StatCard title="Pending Review" value="07" icon={<Clock className="text-rose-600" size={24} />} color="bg-rose-50" />
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="font-bold text-slate-800 mb-4">Quick Insights</h3>
        <p className="text-sm text-slate-600">
          Aap yahan se apne saare modules ko track kar sakti hain. Sidebar ka use karke Courses, Students aur Quizzes ke pages par jaein.
        </p>
      </div>
    </div>
  );
}