
/**
 * Payments Provider Adapter — Manual Invoice mode by default.
 * Stripe is optional, OFF by default.
 */

// Legacy or generic provider interface used currently
export interface PaymentsProvider {
  name: string;
  createInvoice(data: { amount: number; description: string; customerEmail: string }): Promise<{ success: boolean; invoiceId?: string; error?: string }>;
  markPaid(invoiceId: string): Promise<{ success: boolean; error?: string }>;
}

/** Manual Invoice Mode — records in DB, no external payment processing. */
export class ManualInvoiceProvider implements PaymentsProvider {
  name = "manual";

  async createInvoice(data: { amount: number; description: string; customerEmail: string }) {
    // In manual mode, invoices are created directly via the DAL
    console.log(`[PAYMENTS MANUAL] Invoice created: $${data.amount / 100} for ${data.customerEmail}`);
    return { success: true, invoiceId: `manual_${Date.now()}` };
  }

  async markPaid(invoiceId: string) {
    console.log(`[PAYMENTS MANUAL] Invoice ${invoiceId} marked as paid`);
    return { success: true };
  }
}

// ----------------------------------------------------------------------
// New Stripe Adapter Interface for future integration
// ----------------------------------------------------------------------

export interface StripeAdapter {
  createCustomer(email: string, name: string): Promise<string>;
  createInvoice(customerId: string, amount: number, currency: string, description: string): Promise<string>;
  payInvoice(invoiceId: string, paymentMethodId: string): Promise<boolean>;
  getInvoiceStatus(invoiceId: string): Promise<string>;
}

export class StripeNoopAdapter implements StripeAdapter {
  async createCustomer(email: string, name: string): Promise<string> {
    console.log("[StripeNoop] createCustomer", email, name);
    return `cus_mock_${Date.now()}`;
  }

  async createInvoice(customerId: string, amount: number, currency: string, description: string): Promise<string> {
    console.log("[StripeNoop] createInvoice", customerId, amount, currency, description);
    return `inv_mock_${Date.now()}`;
  }

  async payInvoice(invoiceId: string, paymentMethodId: string): Promise<boolean> {
     console.log("[StripeNoop] payInvoice", invoiceId, paymentMethodId);
     return true;
  }

  async getInvoiceStatus(invoiceId: string): Promise<string> {
    console.log("[StripeNoop] getInvoiceStatus", invoiceId);
    return "paid";
  }
}

export function createPaymentsProvider(): PaymentsProvider {
  // Stripe adapter would be added here behind ENABLE_STRIPE flag
  return new ManualInvoiceProvider();
}

export function createStripeAdapter(): StripeAdapter {
  // Return real adapter if configured, else noop
  return new StripeNoopAdapter();
}
