import { Command } from "commander";
import { createPaymentConfirmCommand } from "./confirm";
import { createPaymentCreateCommand } from "./create";
import { createPaymentGetCommand } from "./get";

export function createPaymentCommand(): Command {
  return new Command("payment")
    .description("Create and inspect test payments")
    .addCommand(createPaymentCreateCommand())
    .addCommand(createPaymentConfirmCommand())
    .addCommand(createPaymentGetCommand());
}
