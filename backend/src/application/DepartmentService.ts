import { Department } from '../domain/entities/Department';
import { DirectusRepository } from '../ports/DirectusRepository';

export class DepartmentService {
  constructor(private repository: DirectusRepository) {}

  async list(): Promise<Department[]> {
    return this.repository.listDepartments();
  }

  async getDashboardSummary(role: string, departmentId?: number): Promise<Record<string, unknown>> {
    return this.repository.getDashboardSummary(role, departmentId);
  }
}
