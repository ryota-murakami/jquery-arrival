import Papa from "papaparse";

export interface SalesRow {
  code: string;
  category: string;
  product: string;
  qty: number;
  unitPrice: number;
  launchDate: string;
  status: string;
}

const FORMULA_LEAD_RE = /^[=+\-@\t\r]/;

/**
 * Neutralizes spreadsheet formula injection when exchanging values via CSV.
 * CSV is strictly a value-exchange format; strings starting with =, +, -, @
 * are prefixed with a single quote so they are never auto-evaluated as formulas.
 */
export function sanitizeCsvCellForImport(
  raw: string | number | boolean | null | undefined,
): string {
  const s = raw == null ? "" : String(raw);
  if (FORMULA_LEAD_RE.test(s)) {
    return `'${s}`;
  }
  return s;
}

export function exportRowsToCsv(headers: string[], rows: Array<Array<string | number>>): string {
  const safeRows = rows.map((row) =>
    row.map((cell) => {
      if (typeof cell === "number") return cell;
      const str = String(cell ?? "");
      return FORMULA_LEAD_RE.test(str) ? `'${str}` : str;
    }),
  );
  return Papa.unparse({ fields: headers, data: safeRows }, { newline: "\n" });
}

export function parseCsvToRows(csvText: string): { headers: string[]; rows: string[][] } {
  const parsed = Papa.parse<string[]>(csvText.trim(), {
    skipEmptyLines: true,
  });
  const data = parsed.data;
  if (!data.length) return { headers: [], rows: [] };
  const headers = data[0].map((h) => sanitizeCsvCellForImport(h));
  const rows = data.slice(1).map((r) => r.map((c) => sanitizeCsvCellForImport(c)));
  return { headers, rows };
}

export function computeSalesSummary(rows: SalesRow[]): {
  totalQty: number;
  totalRevenue: number;
  byCategory: Record<string, number>;
} {
  let totalQty = 0;
  let totalRevenue = 0;
  const byCategory: Record<string, number> = {};
  for (const r of rows) {
    const qty = Number(r.qty) || 0;
    const price = Number(r.unitPrice) || 0;
    const amount = qty * price;
    totalQty += qty;
    totalRevenue += amount;
    byCategory[r.category] = (byCategory[r.category] ?? 0) + amount;
  }
  return { totalQty, totalRevenue, byCategory };
}
