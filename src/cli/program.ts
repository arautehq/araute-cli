import { Command } from "commander";
import { createPaymentCommand } from "./commands/payment";

export function createProgram(): Command {
  return new Command()
    .name("araute")
    .description("Local-development CLI for testing Araute payments and webhooks")
    .version("0.1.0")
    .showHelpAfterError()
    .exitOverride()
    .addCommand(createPaymentCommand());
}
