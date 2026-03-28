// pages/LoginPage.js (Tailwind CSS)
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { Input, FormFooter } from '../components/FormField';
import { login } from '../services/api';

function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/user-data');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Sign in to your account"
      onSubmit={handleSubmit}
      error={error}
      loading={loading}
    >
      <Input type="email" name="email" label="Email" placeholder="you@example.com"
        value={form.email} onChange={handleChange} required />
      <Input type="password" name="password" label="Password" placeholder="••••••••"
        value={form.password} onChange={handleChange} required />

      <FormFooter>
        No account?{' '}
        <Link to="/signup" className="text-accent2 font-semibold hover:underline">Sign up</Link>
        {' · '}
        <Link to="/create-teacher" className="text-accent2 font-semibold hover:underline">Register as Teacher</Link>
      </FormFooter>
    </AuthForm>
  );
}

export default LoginPage;
