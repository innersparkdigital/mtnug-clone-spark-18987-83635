import { describe, it, expect } from "vitest";
import { csvSafeCell } from "@/lib/csv";

describe("csvSafeCell", () => {
  it("neutralises text a spreadsheet would run as a formula", () => {
    expect(csvSafeCell("=HYPERLINK(\"http://x\")")).toBe("\"'=HYPERLINK(\"\"http://x\"\")\"");
    expect(csvSafeCell("+cmd")).toBe("\"'+cmd\"");
    expect(csvSafeCell("-2+3")).toBe("\"'-2+3\"");
    expect(csvSafeCell("@SUM(A1)")).toBe("\"'@SUM(A1)\"");
    expect(csvSafeCell("  =1+1")).toBe("\"'  =1+1\"");
  });
  it("leaves ordinary text and numbers unchanged", () => {
    expect(csvSafeCell("Jane Doe")).toBe("\"Jane Doe\"");
    expect(csvSafeCell(-5000)).toBe("\"-5000\"");
    expect(csvSafeCell("-5000")).toBe("\"-5000\"");
    expect(csvSafeCell(null)).toBe("\"\"");
  });
});
