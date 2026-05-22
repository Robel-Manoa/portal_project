import { Feedback } from '../domain/entities/Feedback';
import { DirectusRepository } from '../ports/DirectusRepository';

export class FeedbackService {
  constructor(private repository: DirectusRepository) {}

  async list(status?: string): Promise<Feedback[]> {
    return this.repository.listFeedback(status);
  }

  async create(input: Partial<Feedback>): Promise<Feedback> {
    return this.repository.createFeedback(input);
  }

  async moderate(id: number, status: string, moderatedBy: number): Promise<Feedback> {
    return this.repository.moderateFeedback(id, status, moderatedBy);
  }
}
