import { describe, expect, it } from "vite-plus/test";
import {
  computeSalesSummary,
  exportRowsToCsv,
  parseCsvToRows,
  sanitizeCsvCellForImport,
} from "../src/lib/spreadsheet-csv";

describe("Recipe B: Safe CSV round-trip and sales summary", () => {
  it("neutralizes spreadsheet formula injection on import and export", () => {
    expect(sanitizeCsvCellForImport("=SUM(A1:A5)")).toBe("'=SUM(A1:A5)");
    expect(sanitizeCsvCellForImport("+cmd|' /C calc'!A0")).toBe("'+cmd|' /C calc'!A0");
    expect(sanitizeCsvCellForImport("-1+1")).toBe("'-1+1");
    expect(sanitizeCsvCellForImport("@SUM(1+1)")).toBe("'@SUM(1+1)");
    expect(sanitizeCsvCellForImport("ドリップケトル")).toBe("ドリップケトル");
  });

  it("round-trips Japanese text, commas, quotes, and embedded newlines cleanly", () => {
    const headers = ["コード", "商品名", "数量", "単価"];
    const rows = [
      ["SKU-01", 'ケトル, "Pro"\n限定版', 12, 12800],
      ["SKU-02", "耐熱ガラスサーバー（架空）", 25, 3800],
    ];
    const csv = exportRowsToCsv(headers, rows);
    const parsed = parseCsvToRows(csv);
    expect(parsed.headers).toEqual(headers);
    expect(parsed.rows[0][0]).toBe("SKU-01");
    expect(parsed.rows[0][1]).toBe('ケトル, "Pro"\n限定版');
    expect(parsed.rows[1][1]).toBe("耐熱ガラスサーバー（架空）");
  });

  it("computes total quantity, total revenue, and category breakdown", () => {
    const summary = computeSalesSummary([
      {
        code: "A",
        category: "抽出器具",
        product: "ケトル",
        qty: 10,
        unitPrice: 12000,
        launchDate: "2026-12-01",
        status: "販売中",
      },
      {
        code: "B",
        category: "抽出器具",
        product: "ミル",
        qty: 5,
        unitPrice: 20000,
        launchDate: "2026-12-02",
        status: "販売中",
      },
      {
        code: "C",
        category: "消耗品",
        product: "紙フィルター",
        qty: 50,
        unitPrice: 1000,
        launchDate: "2026-12-03",
        status: "準備中",
      },
    ]);
    expect(summary.totalQty).toBe(65);
    expect(summary.totalRevenue).toBe(270000);
    expect(summary.byCategory["抽出器具"]).toBe(220000);
    expect(summary.byCategory["消耗品"]).toBe(50000);
  });
});
