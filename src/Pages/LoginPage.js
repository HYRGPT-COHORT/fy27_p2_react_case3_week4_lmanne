import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormField from '../Components/FormField';
import { loginUser } from '../Services/authService';
import { getErrorMessage } from '../Services/api';

function LoginPage({ setUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email.';
    }

    if (!form.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!validate()) return;

    try {
      setLoading(true);
      const userData = await loginUser(form);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      navigate('/products');
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow-sm p-4 mx-auto border-danger-subtle"
        style={{ maxWidth: '500px' }}
      >
        <h2 className="text-danger text-center">Login</h2>

        {message && <p className="alert alert-danger">{message}</p>}

        <form onSubmit={handleSubmit}>
          <FormField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <FormField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <button
            className="btn btn-danger w-100"
            disabled={!form.email || !form.password || loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          New user?{' '}
          <Link to="/register" className="text-danger">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;