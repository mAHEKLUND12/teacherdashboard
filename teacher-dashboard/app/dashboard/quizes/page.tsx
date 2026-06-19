"use client";

import React, { useState } from 'react';
import { Plus, FileQuestion, Clock, Edit2, Trash2, Eye, MoreVertical } from 'lucide-react';

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState([
    { id: 1, title: 'React State Management', questions: 10, time: '20 mins', status: 'Published' },
    { id: 2, title: 'Tailwind CSS Basics', questions: 15, time: '30 mins', status: 'Draft' },
    { id: 3, title: 'MongoDB Aggregation', questions: 8, time: '15 mins', status: 'Published' },
  ]);

  // Quiz delete karne ka function
  const deleteQuiz = (id: number) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Quiz Management</h2>
          <p className="text-slate-500 text-sm">Create and track your student assessments.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus size={18} /> Create New Quiz
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition flex justify-between items-start group">
            <div className="flex gap-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl h-fit">
                <FileQuestion size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{quiz.title}</h3>
                <div className="flex gap-4 mt-2 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><FileQuestion size={14} /> {quiz.questions} Qs</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {quiz.time}</span>
                </div>
                <div className="mt-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${quiz.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {quiz.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Management Options */}
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
              <button title="Preview" className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={18} /></button>
              <button title="Edit" className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"><Edit2 size={18} /></button>
              <button 
                title="Delete" 
                onClick={() => deleteQuiz(quiz.id)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}