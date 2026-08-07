import { Command, Option } from "commander";
import { runConfirmPayment } from "../../../application/payments";
import { printJson } from "../../../shared/output";
import { parsePaymentMethod } from "../../../shared/validation";

type ConfirmOptions = {
  method: string;
};

export function createPaymentConfirmCommand(): Command {
  return new Command("confirm")
    .description("Confirm a test payment")
    .argument("<paymentId>", "Payment ID")
    .addOption(
      new Option("--method <method>", "Payment method")
        .choices(["pix", "card"])
        .default("pix"),
    )
    .action(async (paymentId: string, options: ConfirmOptions) => {
      const payment = await runConfirmPayment(paymentId, parsePaymentMethod(options.method));
      printJson(payment);
    });
}
