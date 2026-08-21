import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormField from '../Components/FormField';
import { registerUser } from '../Services/authService';
import { getErrorMessage } from '../Services/api';

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    mobile: ''
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[A-Za-z ]{6,}$/.test(form.name.trim())) {
      newErrors.name = 'Name must contain at least 6 letters.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email.';
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(form.password)) {
      newErrors.password =
        'Use 8 characters with uppercase, lowercase, number and special character.';
    }

    if (!/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = 'Mobile must contain 10 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);

    if (!validate()) return;

    try {
      setLoading(true);
      await registerUser(form);
      setSuccess(true);
      setMessage('Registration successful! Redirecting to login...');
      setForm({ name: '', email: '', password: '', mobile: '' });
      setTimeout(() => navigate('/login'), 1000);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const formComplete = Object.values(form).every((value) => value.trim() !== '');

  return (
    <div className="container py-5">
      <div
        className="card shadow-sm p-4 mx-auto border-danger-subtle"
        style={{ maxWidth: '550px' }}
      >
        <h2 className="text-danger text-center">Register</h2>

        {message && (
          <p className={`alert ${success ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <FormField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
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
          <FormField
            label="Mobile"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            error={errors.mobile}
          />

          <button className="btn btn-danger w-100" disabled={!formComplete || loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          Already registered?{' '}
          <Link to="/login" className="text-danger">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;