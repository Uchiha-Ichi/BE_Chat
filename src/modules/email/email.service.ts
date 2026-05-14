import { Injectable } from '@nestjs/common';
import * as sgMail from '@sendgrid/mail';
import { EmailEntity } from './email.dto';

@Injectable()
export class EmailService {
  private sendGridMail;
  constructor() {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    this.sendGridMail = sgMail;
  }
 
  private async send(payload: EmailEntity) {
    const msg: any = {
      from: payload.from || process.env.SENDGRID_FROM_EMAIL,
      to: payload.to,
      subject: payload.subject,
      template: payload.template,
      html: payload.html,
      text: payload.text,
    };
    return this.sendGridMail
      .send(msg)
      .then(() => console.log(`Email sent to ${payload.to} ${payload.subject}`))
      .catch((error) =>
        console.log('Error sending email', JSON.stringify(error, null, 4)),
      );
  }

  sendTextEmail(payload: EmailEntity): void {
    this.send(payload);
  }
}
