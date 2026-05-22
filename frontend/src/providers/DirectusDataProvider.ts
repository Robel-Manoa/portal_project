import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:4000' });

export const directusApi = {
  login: async (email: string, password: string) => {
    const response = await api.post('/api/auth/login', { email, password });
    return response.data;
  },
  getAnnouncements: async () => {
    const response = await api.get('/api/announcements');
    return response.data;
  },
  createAnnouncement: async (values: any) => {
    const response = await api.post('/api/announcements', values);
    return response.data;
  },
  updateAnnouncement: async (id: number, values: any) => {
    const response = await api.put(`/api/announcements/${id}`, values);
    return response.data;
  },
  deleteAnnouncement: async (id: number) => {
    await api.delete(`/api/announcements/${id}`);
  },
  getFeedback: async () => {
    const response = await api.get('/api/feedback');
    return response.data;
  },
  createFeedback: async (values: any) => {
    const response = await api.post('/api/feedback', values);
    return response.data;
  }
};
