import { Command, Option } from "commander";
import { runCreatePayment } from "../../../application/payments";
import { printJson } from "../../../shared/output";
import { parsePositiveInteger, parsePaymentMethod } from "../../../shared/validation";

type CreateOptions = {
  amount: number;
  method: string;
  description?: string;
};

export function createPaymentCreateCommand(): Command {
  return new Command("create")
    .description("Create a test payment")
    .addOption(
      new Option("--amount <centavos>", "Amount in the smallest currency unit")
        .makeOptionMandatory()
        .argParser((value) => parsePositiveInteger(value, "--amount")),
    )
    .addOption(
      new Option("--method <method>", "Payment method")
        .choices(["pix", "card"])
        .default("pix"),
    )
    .option("--description <text>", "Payment description")
    .action(async (options: CreateOptions) => {
      const payment = await runCreatePayment({
        amount: options.amount,
        method: parsePaymentMethod(options.method),
        ...(options.description ? { description: options.description } : {}),
      });

      printJson(payment);
    });
}
