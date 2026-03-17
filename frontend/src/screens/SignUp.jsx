import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { register } from '../redux/actions/userActions';

const SignUp = () => {
  const [form, setForm] = useState({
    email: '',
    username: '',
    phone_number: '',
    first_name: '',
    last_name: '',
    location: '',
    gender: '',
    password: '',
    confirm_password: '',
  });
  const [message, setMessage] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userRegister = useSelector((state) => state.userRegister);
  const { loading, error, userInfo } = userRegister;

  useEffect(() => {
    if (userInfo) {
      const timer = setTimeout(() => {
        navigate('/login');
      }, 1200);

      return () => clearTimeout(timer);
    }

    return undefined;
  }, [navigate, userInfo]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm_password) {
      setMessage('Passwords do not match');
      return;
    }
    setMessage(null);
    dispatch(register(form));
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h1 className="mb-4">Sign Up</h1>
        {message && <div className="alert alert-danger">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        {userInfo && <div className="alert alert-success">Registration successful. Redirecting to sign in...</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Username</label>
            <input type="text" className="form-control" name="username" value={form.username} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Phone Number</label>
            <input type="text" className="form-control" name="phone_number" value={form.phone_number} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>First Name</label>
            <input type="text" className="form-control" name="first_name" value={form.first_name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Last Name</label>
            <input type="text" className="form-control" name="last_name" value={form.last_name} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Location</label>
            <input type="text" className="form-control" name="location" value={form.location} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label>Gender</label>
            <select className="form-control" name="gender" value={form.gender} onChange={handleChange}>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Confirm Password</label>
            <input type="password" className="form-control" name="confirm_password" value={form.confirm_password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-3 mb-0 text-muted">
          Already registered? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
