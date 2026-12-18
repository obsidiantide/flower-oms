import { describe, expect, it } from "vitest";
import { parsePagination } from "./pagination";

const q = (s: string) => new URLSearchParams(s);

describe("parsePagination", () => {
  it("uses defaults when params are missing", () => {
    expect(parsePagination(q(""))).toEqual({ page: 1, limit: 50, skip: 0 });
  });

  it("computes skip from page and limit", () => {
    expect(parsePagination(q("page=3&limit=20"))).toEqual({ page: 3, limit: 20, skip: 40 });
  });

  it("falls back for zero, negative and non-numeric values", () => {
    expect(parsePagination(q("page=0&limit=0"))).toEqual({ page: 1, limit: 50, skip: 0 });
    expect(parsePagination(q("page=-2&limit=-5"))).toEqual({ page: 1, limit: 50, skip: 0 });
    expect(parsePagination(q("page=abc&limit=1.5"))).toEqual({ page: 1, limit: 50, skip: 0 });
  });

  it("caps limit at the maximum", () => {
    expect(parsePagination(q("limit=100000")).limit).toBe(100);
    expect(parsePagination(q("limit=500"), 50, 200).limit).toBe(200);
  });

  it("ignores page numbers beyond the safe integer range", () => {
    expect(parsePagination(q("page=99999999999999999999")).page).toBe(1);
  });
});
