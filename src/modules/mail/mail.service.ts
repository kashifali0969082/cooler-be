import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.config.get<string>('SMTP_HOST'),
      port: parseInt(this.config.get<string>('SMTP_PORT') || '587'),
      secure: false,
      auth: {
        user: this.config.get<string>('SMTP_USER'),
        pass: this.config.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendCredentialUpdateEmail(
    to: string,
    changes: { field: string; newValue?: string }[],
  ): Promise<void> {
    const changesList = changes
      .map((c) => `• ${c.field}${c.newValue ? `: ${c.newValue}` : ' was updated'}`)
      .join('\n');

    const mailOptions = {
      from: `"Cooler Admin System" <${this.config.get('SMTP_USER')}>`,
      to,
      subject: '🔐 Your Admin Credentials Were Updated',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1a1a2e; padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: #e94560; margin: 0;">Credentials Updated</h1>
          </div>
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
            <p>Hello Admin,</p>
            <p>The following changes were made to your account:</p>
            <pre style="background: #e9ecef; padding: 15px; border-radius: 5px;">${changesList}</pre>
            <p>If you did not make these changes, please contact the system owner immediately.</p>
            <p style="color: #666; font-size: 12px;">This is an automated notification from the Cooler Admin System.</p>
          </div>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      this.logger.log(`Credential update email sent to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}: ${error.message}`);
    }
  }
}
