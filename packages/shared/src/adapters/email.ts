/**
 * Email Provider Adapter — supports Resend (free tier) or DB Outbox fallback.
 */
export interface EmailMessage {
  to: string;
  subject: string;
  body: string;
  html?: string;
  replyTo?: string;
}

export interface EmailProvider {
  name: string;
  send(message: EmailMessage): Promise<{ success: boolean; id?: string; error?: string }>;
}

/** DB Outbox adapter — stores emails in database for viewing in admin UI. */
export class DBOutboxEmailProvider implements EmailProvider {
  name = "db-outbox";
  private createOutboxEntry: (data: { to: string; subject: string; body: string }) => Promise<unknown>;

  constructor(createOutboxEntry: (data: { to: string; subject: string; body: string }) => Promise<unknown>) {
    this.createOutboxEntry = createOutboxEntry;
  }

  async send(message: EmailMessage) {
    try {
      await this.createOutboxEntry({
        to: message.to,
        subject: message.subject,
        body: message.html || message.body,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  }
}

/** Resend adapter — uses Resend free tier (100 emails/day). */
export class ResendEmailProvider implements EmailProvider {
  name = "resend";
  private apiKey: string;
  private from: string;

  constructor(apiKey: string, from = "BookedJobs <noreply@bookjobs.ai>") {
    this.apiKey = apiKey;
    this.from = from;
  }

  async send(message: EmailMessage) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: this.from,
          to: [message.to],
          subject: message.subject,
          html: message.html || message.body,
          reply_to: message.replyTo,
        }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.message || "Unknown error" };
      return { success: true, id: data.id };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  }
}

/** Factory — auto-selects provider based on env config. */
export function createEmailProvider(outboxFn?: (data: { to: string; subject: string; body: string }) => Promise<unknown>): EmailProvider {
  if (process.env.RESEND_API_KEY) {
    return new ResendEmailProvider(process.env.RESEND_API_KEY);
  }
  if (outboxFn) {
    return new DBOutboxEmailProvider(outboxFn);
  }
  // Noop fallback: log to console
  return {
    name: "noop",
    async send(message: EmailMessage) {
      console.log(`[EMAIL NOOP] To: ${message.to}, Subject: ${message.subject}`);
      return { success: true };
    },
  };
}
