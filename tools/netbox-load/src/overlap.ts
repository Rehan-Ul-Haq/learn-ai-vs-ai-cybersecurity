// The first and last address of an IPv4 or IPv6 prefix, as numbers, so that two prefixes can be compared.
export type Range = { text: string; version: 4 | 6; first: bigint; last: bigint };

export function toRange(text: string): Range {
  const [address = "", length = ""] = text.split("/");
  const version = address.includes(":") ? 6 : 4;
  const bits = version === 6 ? 128 : 32;
  let value = 0n;
  if (version === 4) for (const part of address.split(".")) value = value * 256n + BigInt(part);
  else {
    const [left = "", right] = address.split("::");
    const before = left ? left.split(":") : [];
    const after = right ? right.split(":") : [];
    const zeros = right === undefined ? 0 : 8 - before.length - after.length;
    for (const group of [...before, ...Array<string>(zeros).fill("0"), ...after]) value = value * 65536n + BigInt(`0x${group}`);
  }
  const size = 1n << BigInt(bits - Number(length));
  const first = value - (value % size);
  return { text, version, first, last: first + size - 1n };
}

// Sorted by first address, two prefixes overlap when one starts before the furthest end seen so far.
export function findOverlaps(prefixes: string[]): string[] {
  const found: string[] = [];
  for (const version of [4, 6]) {
    const ranges = prefixes.map(toRange).filter((r) => r.version === version);
    ranges.sort((a, b) => (a.first < b.first ? -1 : a.first > b.first ? 1 : 0));
    let furthest: Range | undefined;
    for (const range of ranges) {
      if (furthest && range.first <= furthest.last) found.push(`${furthest.text} and ${range.text}`);
      if (!furthest || range.last > furthest.last) furthest = range;
    }
  }
  return found;
}
