import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
const LoginPage = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('')
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({
      ...credentials,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:5000/api/users/login',
        credentials
      );
      if (res.status === 200) {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('❌ Error:', error.response?.data || error.message);
      alert('Log in failed.');
      if (error.response?.data?.message) {
        setMessage(error.response?.data?.message);
      }
    }
  };

  return (
    <div className="h-full p-5 flex items-center justify-center w-full">
      <div className="flex flex-col gap-5 text-center px-6 py-10 min-w-1 shadow-2xl rounded-3xl">
        <h2>Log in</h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 text-left "
        >
          <div>
            <p>Email</p>
            <input
              name="email"
              type="email"
              className="inputForms"
              value={credentials.email}
              placeholder="ex. adrian@example.com"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <p>Password</p>
            <input
              name="password"
              type="password"
              className="inputForms"
              value={credentials.password}
              onChange={handleChange}
              placeholder="password"
              required
            />
          </div>
          {message && <p>{message}</p>}
          <div className="text-center">
            <input type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
