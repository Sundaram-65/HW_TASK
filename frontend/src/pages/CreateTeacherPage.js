// pages/CreateTeacherPage.js - One form → inserts into BOTH tables (Tailwind CSS)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { Input, Select, FormFooter } from '../components/FormField';
import { createTeacher } from '../services/api';

function CreateTeacherPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '', first_name: '', last_name: '', password: '',
    university_name: '', gender: '', year_joined: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await createTeacher(form); // Single API call → inserts into both tables
      setSuccess('Teacher registered! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Register Teacher"
      subtitle="Creates a user account + teacher profile in one step"
      onSubmit={handleSubmit}
      error={error}
      success={success}
      loading={loading}
    >
      {/* ── auth_user fields ── */}
      <div className="grid grid-cols-2 gap-4">
        <Input type="text" name="first_name" label="First Name" placeholder="Jane"
          value={form.first_name} onChange={handleChange} required />
        <Input type="text" name="last_name" label="Last Name" placeholder="Smith"
          value={form.last_name} onChange={handleChange} required />
      </div>
      <Input type="email" name="email" label="Email" placeholder="teacher@university.edu"
        value={form.email} onChange={handleChange} required />
      <Input type="password" name="password" label="Password" placeholder="Min. 6 characters"
        value={form.password} onChange={handleChange} required />

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Teacher Details</span>
        <div className="flex-1 border-t border-border" />
      </div>

      {/* ── teachers fields ── */}
      <Input type="text" name="university_name" label="University Name" placeholder="e.g. IIT Delhi"
        value={form.university_name} onChange={handleChange} required />

      <div className="grid grid-cols-2 gap-4">
        <Select name="gender" label="Gender" value={form.gender} onChange={handleChange} required>
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </Select>
        <Input type="number" name="year_joined" label="Year Joined"
          placeholder={new Date().getFullYear()} min="1950" max={new Date().getFullYear()}
          value={form.year_joined} onChange={handleChange} required />
      </div>

      <FormFooter>
        Already registered?{' '}
        <Link to="/login" className="text-accent2 font-semibold hover:underline">Sign in</Link>
      </FormFooter>
    </AuthForm>
  );
}

export default CreateTeacherPage;
