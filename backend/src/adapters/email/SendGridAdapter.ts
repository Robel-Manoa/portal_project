import axios from 'axios';
import { EmailSender } from '../../ports/EmailSender';

export class SendGridAdapter implements EmailSender {
  constructor(private apiKey: string) {}

  async sendMail(options: { to: string; subject: string; text: string; html?: string }): Promise<void> {
    if (!this.apiKey) {
      console.warn('SendGrid API key is not configured. Email suppressed.', options);
      return;
    }

    await axios.post(
      'https://api.sendgrid.com/v3/mail/send',
      {
        personalizations: [{ to: [{ email: options.to }] }],
        from: { email: 'noreply@company.local', name: 'Nexus Portal' },
        subject: options.subject,
        content: [{ type: 'text/plain', value: options.text }]
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );
  }
}
