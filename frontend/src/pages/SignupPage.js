// pages/SignupPage.js (Tailwind CSS)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { Input, FormFooter } from '../components/FormField';
import { signup } from '../services/api';

function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', first_name: '', last_name: '', password: '' });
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
      await signup(form);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Create account"
      subtitle="Join the teacher portal today"
      onSubmit={handleSubmit}
      error={error}
      success={success}
      loading={loading}
    >
      {/* Side-by-side first/last name */}
      <div className="grid grid-cols-2 gap-4">
        <Input type="text" name="first_name" label="First Name" placeholder="John"
          value={form.first_name} onChange={handleChange} required />
        <Input type="text" name="last_name" label="Last Name" placeholder="Doe"
          value={form.last_name} onChange={handleChange} required />
      </div>

      <Input type="email" name="email" label="Email" placeholder="you@example.com"
        value={form.email} onChange={handleChange} required />
      <Input type="password" name="password" label="Password" placeholder="Min. 6 characters"
        value={form.password} onChange={handleChange} required />

      <FormFooter>
        Already have an account?{' '}
        <Link to="/login" className="text-accent2 font-semibold hover:underline">Sign in</Link>
      </FormFooter>
    </AuthForm>
  );
}

export default SignupPage;
