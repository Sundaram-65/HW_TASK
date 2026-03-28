// pages/UserDataPage.js - Protected page showing auth_user data (Tailwind CSS)
import React, { useState, useEffect } from 'react';
import { getMyUser } from '../services/api';

function DataRow({ label, value }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-surface2 border border-border rounded-xl">
      <span className="text-xs font-semibold text-muted uppercase tracking-wider">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}

function UserDataPage() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyUser()
      .then((res) => setUser(res.data.user))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load user data.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      className="min-h-[calc(100vh-64px)] flex items-start justify-center px-4 py-12"
      style={{ background: 'radial-gradient(ellipse at 30% 80%, rgba(108,99,255,0.06) 0%, transparent 60%)' }}
    >
      <div className="w-full max-w-lg bg-surface border border-border rounded-2xl p-10 shadow-2xl">

        {/* Header */}
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-border">
          <span className="text-4xl">👤</span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">User Profile</h1>
            <p className="text-xs text-muted mt-0.5">
              Data from{' '}
              <code className="bg-surface2 text-accent2 px-1.5 py-0.5 rounded text-xs">auth_user</code>
              {' '}table
            </p>
          </div>
        </div>

        {loading && (
          <p className="text-muted text-sm pulse-fade">Loading...</p>
        )}

        {error && (
          <div className="px-4 py-3 rounded-lg text-sm bg-red-400/10 text-red-400 border border-red-400/20">
            {error}
          </div>
        )}

        {user && (
          <div className="flex flex-col gap-2.5">
            <DataRow label="ID" value={`#${user.id}`} />
            <DataRow label="First Name" value={user.first_name} />
            <DataRow label="Last Name" value={user.last_name} />
            <DataRow label="Email" value={user.email} />
            <DataRow
              label="Created At"
              value={new Date(user.created_at).toLocaleDateString('en-IN', {
                year: 'numeric', month: 'long', day: 'numeric',
              })}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDataPage;
