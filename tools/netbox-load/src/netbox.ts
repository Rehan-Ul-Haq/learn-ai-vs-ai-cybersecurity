// A small client for NetBox's REST API. It only ever talks to NetBox on this computer.
const BASE = "http://127.0.0.1:8000/api/";

export type Row = { id: number; [field: string]: unknown };

async function call(path: string, init: RequestInit = {}): Promise<unknown> {
  const token = process.env["NETBOX_TOKEN"];
  if (!token) throw new Error("NETBOX_TOKEN is missing. Run this through npm run load or npm run check.");
  const response = await fetch(new URL(path, BASE), {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error(`NetBox answered ${response.status} for ${path}: ${(await response.text()).slice(0, 500)}`);
  return response.json();
}

export async function list(path: string): Promise<Row[]> {
  const rows: Row[] = [];
  for (;;) {
    const page = (await call(`${path}?limit=500&offset=${rows.length}`)) as { count: number; results: Row[] };
    rows.push(...page.results);
    if (rows.length >= page.count || page.results.length === 0) return rows;
  }
}

// NetBox saves each batch completely or not at all.
export async function create(path: string, items: object[]): Promise<void> {
  for (let i = 0; i < items.length; i += 100) {
    await call(path, { method: "POST", body: JSON.stringify(items.slice(i, i + 100)) });
  }
}
