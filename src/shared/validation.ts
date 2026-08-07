import type { PaymentMethodType } from "@araute/sdk";

export function parsePositiveInteger(value: string, optionName: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${optionName} must be a positive integer`);
  }

  return parsed;
}

export function parsePort(value: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error("--port must be between 1 and 65535");
  }

  return parsed;
}

export function parsePaymentMethod(value: string): PaymentMethodType {
  const normalized = value.toUpperCase();
  if (normalized !== "PIX" && normalized !== "CARD") {
    throw new Error("--method must be pix or card");
  }

  return normalized;
}
