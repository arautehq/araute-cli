import { Araute, type Payment } from "@araute/sdk";
import type { PaymentConfirm, PaymentCreate } from "@araute/sdk";

export type PaymentGateway = {
  create(input: PaymentCreate): Promise<Payment>;
  confirm(id: string, input?: PaymentConfirm): Promise<Payment>;
  get(id: string): Promise<Payment>;
};

export function createArauteClient(): Araute {
  const apiKey = process.env.ARAUTE_API_KEY;
  if (!apiKey) {
    throw new Error("ARAUTE_API_KEY is required for payment commands");
  }

  return new Araute({ apiKey });
}

export function createPaymentGateway(): PaymentGateway {
  return createArauteClient().payments;
}
