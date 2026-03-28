// components/AuthForm.js - Reusable form card wrapper (Tailwind CSS)
import React from 'react';

function AuthForm({ title, subtitle, onSubmit, children, error, success, loading }) {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12"
      style={{ background: 'radial-gradient(ellipse at 60% 20%, rgba(108,99,255,0.08) 0%, transparent 60%)' }}>
      <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-10 shadow-2xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-extrabold text-white mb-1">{title}</h1>
          {subtitle && <p className="text-muted text-sm">{subtitle}</p>}
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-lg text-sm bg-red-400/10 text-red-400 border border-red-400/20">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 px-4 py-3 rounded-lg text-sm bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {children}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full flex items-center justify-center gap-2 py-3 px-4 bg-accent hover:bg-[#5b53e0] disabled:opacity-60 disabled:cursor-not-allowed text-white font-display font-semibold text-sm rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            {loading && <span className="spinner" />}
            {loading ? 'Please wait...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthForm;
