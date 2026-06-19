"use client";

import React, { useState } from 'react';
import { User, Mail, Phone, Book, Save, Clock, Pencil } from 'lucide-react'; // PencilSquare ki jagah Pencil

const inputFields = [
  { id: 'fullName', label: 'Full Name', defaultValue: 'Mehak Teacher', icon: User },
  { id: 'emailAddress', label: 'Email Address', defaultValue: 'mehak@teacher.com', icon: Mail },
  { id: 'phoneNumber', label: 'Phone Number', placeholder: '+92 300 0000000', icon: Phone },
  { id: 'specialization', label: 'Specialization', defaultValue: 'Full-Stack Development', icon: Book },
];

export default function ProfilePage() {
  const [formData, setFormData] = useState({});

  const handleInputChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    console.log('Saving profile data:', formData);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Premium Dark Blue Banner */}
      <div className="bg-[#051c33] text-white py-12 px-6 shadow-md relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between z-10 relative">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Teacher Account Center</h1>
            <p className="text-slate-200 mt-2 text-lg">Mehak Teacher | Your portal</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition font-medium shadow-sm">
            <Pencil size={20} /> View All Profiles
          </button>
        </div>
      </div>

      {/* Main Profile Area */}
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <div className="grid md:grid-cols-3 md:gap-10 gap-8">
          
          {/* Column 1: Teacher Card */}
          <div className="md:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-slate-200 flex items-center justify-center border-4 border-slate-100 shadow-inner text-4xl text-slate-500 font-bold">
                M
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mt-6">Mehak Teacher</h3>
              <p className="text-blue-600 font-semibold text-lg">Instructor</p>
            </div>
          </div>

          {/* Column 2: Form Section */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Personal Information</h2>
              <p className="text-slate-500 mt-1">Review and update your details.</p>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                {inputFields.map(({ id, label, defaultValue, placeholder, icon: Icon }) => (
                  <div key={id} className="space-y-3">
                    <label className="text-base font-semibold text-slate-700 block">{label}</label>
                    <div className="flex items-center gap-4 px-5 py-3.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-blue-400 transition">
                      <Icon size={20} className="text-slate-400" />
                      <input 
                        type={id === 'emailAddress' ? 'email' : 'text'}
                        defaultValue={defaultValue} 
                        placeholder={placeholder}
                        className="bg-transparent w-full outline-none text-base text-slate-900"
                        onChange={(e) => handleInputChange(id, e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex justify-end">
                <button 
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
                >
                  <Save size={20} /> Apply Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}