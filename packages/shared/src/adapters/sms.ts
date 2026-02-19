/**
 * SMS Provider Adapter — BYO Twilio only, OFF by default.
 */
export interface SmsMessage {
  to: string;
  body: string;
}

export interface SmsProvider {
  name: string;
  send(message: SmsMessage): Promise<{ success: boolean; sid?: string; error?: string }>;
}

/** Noop — logs SMS intent, does not send. Default when SMS is disabled. */
export class NoopSmsProvider implements SmsProvider {
  name = "noop";

  async send(message: SmsMessage) {
    console.log(`[SMS NOOP] To: ${message.to}, Body: ${message.body.slice(0, 50)}...`);
    return { success: true };
  }
}

/** Twilio adapter — BYO account. Only active when tenant provides credentials. */
export class TwilioSmsProvider implements SmsProvider {
  name = "twilio";
  private accountSid: string;
  private authToken: string;
  private fromNumber: string;

  constructor(accountSid: string, authToken: string, fromNumber: string) {
    this.accountSid = accountSid;
    this.authToken = authToken;
    this.fromNumber = fromNumber;
  }

  async send(message: SmsMessage) {
    try {
      const url = `https://api.twilio.com/2010-04-01/Accounts/${this.accountSid}/Messages.json`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Basic " + btoa(`${this.accountSid}:${this.authToken}`),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          To: message.to,
          From: this.fromNumber,
          Body: message.body,
        }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.message || "Twilio error" };
      return { success: true, sid: data.sid };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  }
}

export function createSmsProvider(): SmsProvider {
  if (
    process.env.ENABLE_SMS === "true" &&
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_PHONE_NUMBER
  ) {
    return new TwilioSmsProvider(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN,
      process.env.TWILIO_PHONE_NUMBER
    );
  }
  return new NoopSmsProvider();
}
