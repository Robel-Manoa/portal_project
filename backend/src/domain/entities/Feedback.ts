import { Department } from './Department';
import { Employee } from './Employee';

export interface Feedback {
  id: number;
  author: Employee;
  department?: Department;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  moderatedBy?: Employee;
  createdAt: string;
  updatedAt: string;
}
