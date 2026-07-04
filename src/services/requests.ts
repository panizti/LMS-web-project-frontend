import { axiosInstance } from '@/lib/axios';

export const requestApi = {
  getAll: async () => {
    const res = await axiosInstance.get('/requests');
    return res.data;
  },

  create: async (data: { type: string; note?: string }) => {
    const res = await axiosInstance.post('/requests', data);
    return res.data;
  },

  process: async (id: string, action: 'approve' | 'reject') => {
    const res = await axiosInstance.post(`/requests/${id}/process`, { action });
    return res.data;
  },
};
