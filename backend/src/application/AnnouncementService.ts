import { Announcement } from '../domain/entities/Announcement';
import { DirectusRepository } from '../ports/DirectusRepository';
import { EmailSender } from '../ports/EmailSender';

export class AnnouncementService {
  constructor(
    private repository: DirectusRepository,
    private emailSender: EmailSender
  ) {}

  async listPublished(): Promise<Announcement[]> {
    return this.repository.getPublishedAnnouncements();
  }

  async create(input: Partial<Announcement>): Promise<Announcement> {
    const announcement = await this.repository.createAnnouncement(input);
    await this.emailSender.sendMail({
      to: 'all@company.local',
      subject: `New Announcement: ${announcement.title}`,
      text: `A new company announcement has been published: ${announcement.title}`
    });
    return announcement;
  }

  async update(id: number, input: Partial<Announcement>): Promise<Announcement> {
    return this.repository.updateAnnouncement(id, input);
  }

  async delete(id: number): Promise<boolean> {
    return this.repository.deleteAnnouncement(id);
  }
}
