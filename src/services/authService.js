import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const register = async (userData) => {
  const response = await axios.post(
    `${API_URL}/api/auth/register`,
    userData
  );

  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

export const login = async (userData) => {
  const response = await axios.post(
    `${API_URL}/api/auth/login`,
    userData
  );

  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

export const logout = () => {
  localStorage.removeItem('user');
};