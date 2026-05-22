import { Department } from './Department';
import { Role } from './Role';

export interface Employee {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  department?: Department;
  role: Role;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}
