import axios from 'axios';

axios.defaults.baseURL = process.env.REACT_APP_API_URL;

// מצרף את הטוקן לכל בקשה
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// תופס שגיאות, ובמקרה של 401 מעביר ללוגין
axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.status, error.message);
    const isAuthRequest = ['/login', '/register'].includes(error.config?.url);
    if (error.response?.status === 401 && !isAuthRequest) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default {
  getTasks: async () => {
    const result = await axios.get("/items");
    return result.data;
  },

  addTask: async (name) => {
    const result = await axios.post("/items", { name, isComplete: false });
    return result.data;
  },

  setCompleted: async (id, isComplete) => {
    const result = await axios.put(`/items/${id}`, { isComplete });
    return result.data;
  },

  deleteTask: async (id) => {
    await axios.delete(`/items/${id}`);
  },

  register: async (username, password) => {
    const result = await axios.post('/register', { username, password });
    localStorage.setItem('token', result.data.token);
  },

  login: async (username, password) => {
    const result = await axios.post('/login', { username, password });
    localStorage.setItem('token', result.data.token);
  }
};
