import { Employee } from './Employee';

export interface Announcement {
  id: number;
  title: string;
  content: string;
  published: boolean;
  publishedAt?: string;
  author?: Employee;
  createdAt: string;
  updatedAt: string;
}
