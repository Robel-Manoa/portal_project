import { Announcement } from '../domain/entities/Announcement';
import { Department } from '../domain/entities/Department';
import { Employee } from '../domain/entities/Employee';
import { Feedback } from '../domain/entities/Feedback';

export interface DirectusRepository {
  getPublishedAnnouncements(): Promise<Announcement[]>;
  createAnnouncement(input: Partial<Announcement>): Promise<Announcement>;
  updateAnnouncement(id: number, input: Partial<Announcement>): Promise<Announcement>;
  deleteAnnouncement(id: number): Promise<boolean>;
  listDepartments(): Promise<Department[]>;
  listFeedback(status?: string): Promise<Feedback[]>;
  createFeedback(input: Partial<Feedback>): Promise<Feedback>;
  moderateFeedback(id: number, status: string, moderatedBy: number): Promise<Feedback>;
  getDashboardSummary(role: string, departmentId?: number): Promise<Record<string, any>>;
  authenticateUser(email: string, password: string): Promise<Employee | null>;
}
