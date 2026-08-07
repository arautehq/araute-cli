import { describe, expect, test } from "bun:test";
import {
  parsePaymentMethod,
  parsePort,
  parsePositiveInteger,
} from "../src/shared/validation";

describe("CLI validation", () => {
  test("accepts valid amounts and ports", () => {
    expect(parsePositiveInteger("1000", "--amount")).toBe(1000);
    expect(parsePort("8787")).toBe(8787);
  });

  test("normalizes payment methods", () => {
    expect(parsePaymentMethod("pix")).toBe("PIX");
    expect(parsePaymentMethod("CARD")).toBe("CARD");
  });

  test("rejects invalid numeric and method values", () => {
    expect(() => parsePositiveInteger("0", "--amount")).toThrow();
    expect(() => parsePort("65536")).toThrow();
    expect(() => parsePaymentMethod("boleto")).toThrow();
  });
});
