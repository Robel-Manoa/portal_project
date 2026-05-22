import axios, { AxiosInstance } from 'axios';
import { Announcement } from '../../domain/entities/Announcement';
import { Department } from '../../domain/entities/Department';
import { Employee } from '../../domain/entities/Employee';
import { Feedback } from '../../domain/entities/Feedback';
import { DirectusRepository } from '../../ports/DirectusRepository';

export const createDirectusAdapter = (baseUrl: string): DirectusRepository => {
  const client: AxiosInstance = axios.create({
    baseURL: `${baseUrl}/items`,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' }
  });

  const mapAnnouncement = (raw: any): Announcement => ({
    id: raw.id,
    title: raw.title,
    content: raw.content,
    published: raw.published,
    publishedAt: raw.published_at,
    author: raw.author ?? null,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at
  });

  return {
    async getPublishedAnnouncements() {
      const response = await client.get('/announcements', {
        params: { filter: { published: { _eq: true } }, sort: '-published_at' }
      });
      return response.data.data.map(mapAnnouncement);
    },

    async createAnnouncement(input) {
      const response = await client.post('/announcements', input);
      return mapAnnouncement(response.data.data);
    },

    async updateAnnouncement(id, input) {
      const response = await client.patch(`/announcements/${id}`, input);
      return mapAnnouncement(response.data.data);
    },

    async deleteAnnouncement(id) {
      await client.delete(`/announcements/${id}`);
      return true;
    },

    async listDepartments() {
      const response = await client.get('/departments', { params: { sort: 'name' } });
      return response.data.data as Department[];
    },

    async listFeedback(status) {
      const params: any = status ? { filter: { status: { _eq: status } }, sort: '-created_at' } : { sort: '-created_at' };
      const response = await client.get('/feedback', { params });
      return response.data.data as Feedback[];
    },

    async createFeedback(input) {
      const response = await client.post('/feedback', input);
      return response.data.data as Feedback;
    },

    async moderateFeedback(id, status, moderatedBy) {
      const response = await client.patch(`/feedback/${id}`, { status, moderated_by: moderatedBy });
      return response.data.data as Feedback;
    },

    async getDashboardSummary(role, departmentId) {
      const [announcementsData, departmentsData, feedbackData] = await Promise.all([
        this.getPublishedAnnouncements(),
        this.listDepartments(),
        this.listFeedback(undefined)
      ]);

      return {
        role,
        departmentId: departmentId ?? null,
        announcementCount: announcementsData.length,
        departmentCount: departmentsData.length,
        recentFeedback: feedbackData.slice(0, 5)
      };
    },

    async authenticateUser(email, password) {
      const authClient = axios.create({ baseURL: `${baseUrl}/auth`, timeout: 10000 });
      const response = await authClient.post('/login', { email, password });
      const user = response.data?.data?.user;
      if (!user) {
        return null;
      }
      const profileResponse = await client.get('/employees', { params: { filter: { email: { _eq: email } }, limit: 1 } });
      return profileResponse.data.data[0] as Employee;
    }
  };
};
