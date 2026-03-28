// pages/TeacherDataPage.js - Protected page showing teachers data (Tailwind CSS)
import React, { useState, useEffect } from 'react';
import { getMyTeacher } from '../services/api';

function DataRow({ label, value }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-surface2 border border-border rounded-xl">
      <span className="text-xs font-semibold text-muted uppercase tracking-wider">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-5 mb-2">
      {children}
    </p>
  );
}

function TeacherDataPage() {
  const [teacher, setTeacher] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyTeacher()
      .then((res) => setTeacher(res.data.teacher))
      .catch((err) => setError(err.response?.data?.message || 'No teacher profile found for this account.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      className="min-h-[calc(100vh-64px)] flex items-start justify-center px-4 py-12"
      style={{ background: 'radial-gradient(ellipse at 70% 10%, rgba(167,139,250,0.06) 0%, transparent 60%)' }}
    >
      <div className="w-full max-w-lg bg-surface border border-border rounded-2xl p-10 shadow-2xl">

        {/* Header */}
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-border">
          <span className="text-4xl">🎓</span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">Teacher Profile</h1>
            <p className="text-xs text-muted mt-0.5">
              <code className="bg-surface2 text-accent2 px-1.5 py-0.5 rounded text-xs">teachers</code>
              {' '}JOIN{' '}
              <code className="bg-surface2 text-accent2 px-1.5 py-0.5 rounded text-xs">auth_user</code>
            </p>
          </div>
        </div>

        {loading && <p className="text-muted text-sm pulse-fade">Loading...</p>}

        {error && (
          <div className="px-4 py-3 rounded-lg text-sm bg-red-400/10 text-red-400 border border-red-400/20">
            {error}
          </div>
        )}

        {teacher && (
          <>
            <SectionLabel>Auth User Info</SectionLabel>
            <div className="flex flex-col gap-2.5">
              <DataRow label="User ID" value={`#${teacher.user_id}`} />
              <DataRow label="Name" value={`${teacher.first_name} ${teacher.last_name}`} />
              <DataRow label="Email" value={teacher.email} />
            </div>

            <SectionLabel>Teacher Info</SectionLabel>
            <div className="flex flex-col gap-2.5">
              <DataRow label="Teacher ID" value={`#${teacher.teacher_id}`} />
              <DataRow label="University" value={teacher.university_name} />
              <DataRow
                label="Gender"
                value={teacher.gender.charAt(0).toUpperCase() + teacher.gender.slice(1)}
              />
              <DataRow label="Year Joined" value={teacher.year_joined} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TeacherDataPage;
