import { describe, expect, test } from "bun:test";
import { createProgram } from "../src/cli/program";

describe("CLI command tree", () => {
  test("registers the supported command hierarchy", () => {
    const program = createProgram();

    expect(program.commands.map((command) => command.name())).toEqual(["payment"]);
    expect(program.commands[0]?.commands.map((command) => command.name())).toEqual([
      "create",
      "confirm",
      "get",
    ]);
  });

  test("documents the payment commands in generated help", () => {
    const help = createProgram().helpInformation();

    expect(help).toContain("Local-development CLI");
    expect(help).toContain("payment");
  });
});
