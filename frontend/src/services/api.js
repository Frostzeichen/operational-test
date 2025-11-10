import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskAPI = {
  // Get all tasks
  getAllTasks: () => api.get('/tasks/'),

  // Create a new task
  createTask: (taskData) => api.post('/tasks/', taskData),

  // Get a single task
  getTask: (id) => api.get(`/tasks/${id}/`),

  // Update a task (PUT)
  updateTask: (id, taskData) => api.put(`/tasks/${id}/`, taskData),

  // Toggle completed status (PATCH)
  toggleTask: (id, completed) => api.patch(`/tasks/${id}/`, { completed }),

  // Delete a task
  deleteTask: (id) => api.delete(`/tasks/${id}/`),
};

export default api;
