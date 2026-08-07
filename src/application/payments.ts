import type {
  Payment,
  PaymentConfirm,
  PaymentMethodType,
} from "@araute/sdk";
import { createPaymentGateway, type PaymentGateway } from "../infra/araute-client";

type CreatePaymentInput = {
  amount: number;
  method: PaymentMethodType;
  description?: string;
};

export async function runCreatePayment(
  input: CreatePaymentInput,
  gateway: PaymentGateway = createPaymentGateway(),
): Promise<Payment> {
  return gateway.create({
    amount: input.amount,
    methods: [input.method],
    ...(input.description ? { description: input.description } : {}),
  });
}

export async function runConfirmPayment(
  id: string,
  method: PaymentMethodType,
  gateway: PaymentGateway = createPaymentGateway(),
): Promise<Payment> {
  const input: PaymentConfirm = { paymentMethodData: { type: method } };
  return gateway.confirm(id, input);
}

export async function runGetPayment(
  id: string,
  gateway: PaymentGateway = createPaymentGateway(),
): Promise<Payment> {
  return gateway.get(id);
}
