import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

import { environment } from '../../../environments/environment';

const RATE_LIMIT_KEY = 'bs:last-contact-submit';
/** One submission per 60s from the same browser — blunt anti-spam, no backend. */
const RATE_LIMIT_MS = 60_000;

export interface ContactPayload {
  name: string;
  age: string;
  phone: string;
  email: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  async send(payload: ContactPayload): Promise<void> {
    const last = Number(localStorage.getItem(RATE_LIMIT_KEY) ?? 0);
    if (Date.now() - last < RATE_LIMIT_MS) {
      throw new Error('RATE_LIMITED');
    }

    await emailjs.send(
      environment.emailjs.serviceId,
      environment.emailjs.templateId,
      { ...payload },
      { publicKey: environment.emailjs.publicKey }
    );

    localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  }
}
