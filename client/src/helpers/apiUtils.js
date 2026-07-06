import axios from 'axios';
import { getNavigate } from './NavigateHelper';

const mernDashApi = axios.create({});

mernDashApi.interceptors.request.use(function (config) {
  const token = localStorage.getItem('mern_admin_dashboard');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle invalid token in the response
mernDashApi.interceptors.response.use(
  (response) => response, // pass through valid responses
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token is invalid or expired
      localStorage.removeItem('mern_admin_dashboard');
      const navigate = getNavigate();
      if (navigate) {
        navigate('/user/login');
      }else{
        window.location.href = '/user/login'
      }
    }
    return Promise.reject(error); // still return the error to calling code
  }
);

export default mernDashApi;
