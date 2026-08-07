import { Command } from "commander";
import { runGetPayment } from "../../../application/payments";
import { printJson } from "../../../shared/output";

export function createPaymentGetCommand(): Command {
  return new Command("get")
    .description("Get a test payment")
    .argument("<paymentId>", "Payment ID")
    .action(async (paymentId: string) => {
      printJson(await runGetPayment(paymentId));
    });
}
