import { describe, expect, it } from "vitest";
import { escapeCsvCell, toCsv } from "./csv";

describe("escapeCsvCell", () => {
  it("leaves plain values untouched and renders null as empty", () => {
    expect(escapeCsvCell("Aysel")).toBe("Aysel");
    expect(escapeCsvCell(42)).toBe("42");
    expect(escapeCsvCell(null)).toBe("");
    expect(escapeCsvCell(undefined)).toBe("");
  });

  it("quotes values with commas, quotes and newlines", () => {
    expect(escapeCsvCell("Baku, Nizami 5")).toBe('"Baku, Nizami 5"');
    expect(escapeCsvCell('say "hi"')).toBe('"say ""hi"""');
    expect(escapeCsvCell("a\nb")).toBe('"a\nb"');
  });

  it("neutralises formula injection but keeps negative numbers", () => {
    expect(escapeCsvCell("=SUM(A1)")).toBe("'=SUM(A1)");
    expect(escapeCsvCell("@cmd")).toBe("'@cmd");
    expect(escapeCsvCell("-5")).toBe("-5");
  });
});

describe("toCsv", () => {
  it("joins header and rows with escaping", () => {
    expect(toCsv(["a", "b"], [["x,y", 1], ["z", null]])).toBe('a,b\n"x,y",1\nz,');
  });
});
