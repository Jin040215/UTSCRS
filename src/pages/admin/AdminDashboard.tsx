import React, { useState } from 'react';
import { LayoutDashboard, Users, BookOpen, LogOut, FilePlus } from 'lucide-react';
import { auth } from '../../services/firebase';
import StudentsList from '../../components/admin/StudentsList';
import CourseManager from '../../components/admin/CourseManager';
import CourseRegistration from '../../components/admin/CourseRegistration';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'registration' | 'students' | 'courses'>('registration');

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#001e40] text-white flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 font-headline font-bold text-xl mb-8">
            <LayoutDashboard className="text-blue-400" />
            Admin Portal
          </div>
          <nav className="space-y-2 font-body">
            <button
              onClick={() => setActiveTab('registration')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'registration' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FilePlus className="w-5 h-5" />
              Course Registration
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'students' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Users className="w-5 h-5" />
              Students' Results
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'courses' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              Course Management
            </button>

            <div className="pt-4 mt-4 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-lg font-semibold transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {activeTab === 'registration' && <CourseRegistration />}
        {activeTab === 'students' && <StudentsList />}
        {activeTab === 'courses' && <CourseManager />}
      </main>
    </div>
  );
}
