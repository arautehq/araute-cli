#!/usr/bin/env bun

import { CommanderError } from "commander";
import { createProgram } from "./cli/program";
import { formatCliError } from "./shared/errors";

export async function main(argv: string[] = process.argv): Promise<void> {
  await createProgram().parseAsync(argv);
}

if (import.meta.main) {
  try {
    await main();
  } catch (error) {
    if (error instanceof CommanderError && ["commander.helpDisplayed", "commander.version"].includes(error.code)) {
      process.exitCode = 0;
    } else {
      console.error(formatCliError(error));
      process.exitCode = 1;
    }
  }
}
