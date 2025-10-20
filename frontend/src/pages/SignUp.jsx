import React from 'react';
import { useState } from 'react';
import axios from 'axios';

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:5000/api/users/register',
        formData
      );
    } catch (error) {
      console.error('❌ Error:', error.response?.data || error.message);
      alert('Sign up failed.');
      if (error.response?.data?.message) {
        setMessage(error.response?.data?.message);
      }
    }
  };

  return (
    <div className="h-full p-5 flex items-center justify-center w-full">
      <div className="flex flex-col gap-5 text-center px-6 py-10 min-w-1 shadow-2xl rounded-3xl">
        <h2>Sign up</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 ">
          <div className="flex text-left gap-4">
            <div>
              <p>First Name</p>
              <input
                className="inputForms"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
              />
            </div>
            <div>
              <p>Last Name</p>
              <input
                className="inputForms"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
              />
            </div>
          </div>
          <input
            className="inputForms"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            className="inputForms"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <input
            className="inputForms"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            required
          />
          {message && <p>{message}</p>}
          <div className='text-center'>
            <input type="submit" className="bg-blue-500 px-8 py-2 rounded-md text-white" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
