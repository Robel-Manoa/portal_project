export interface Role {
  id: number;
  key: 'hr_admin' | 'department_admin' | 'employee';
  name: string;
  description?: string;
}
