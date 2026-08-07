import { describe, expect, test } from "bun:test";
import type { Payment } from "@araute/sdk";
import { runConfirmPayment, runCreatePayment, runGetPayment } from "../src/application/payments";
import type { PaymentGateway } from "../src/infra/araute-client";

const payment = { id: "pi_test", object: "PAYMENT_INTENT" } as Payment;

function fakeGateway() {
  const calls: Record<string, unknown[]> = {};
  const gateway: PaymentGateway = {
    async create(input) {
      calls.create = [input];
      return payment;
    },
    async confirm(id, input) {
      calls.confirm = [id, input];
      return payment;
    },
    async get(id) {
      calls.get = [id];
      return payment;
    },
  };

  return { calls, gateway };
}

describe("payment application actions", () => {
  test("maps the CLI payment method to the SDK create input", async () => {
    const { calls, gateway } = fakeGateway();

    await runCreatePayment({ amount: 1000, method: "PIX", description: "Local test" }, gateway);

    expect(calls.create).toEqual([
      { amount: 1000, methods: ["PIX"], description: "Local test" },
    ]);
  });

  test("maps confirmation input and forwards the payment id", async () => {
    const { calls, gateway } = fakeGateway();

    await runConfirmPayment("pi_test", "CARD", gateway);

    expect(calls.confirm).toEqual([
      "pi_test",
      { paymentMethodData: { type: "CARD" } },
    ]);
  });

  test("forwards payment lookup", async () => {
    const { calls, gateway } = fakeGateway();

    await runGetPayment("pi_test", gateway);

    expect(calls.get).toEqual(["pi_test"]);
  });
});
