import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "BTC rips back to $48,900 within 24 hours: the 13% flush liquidated leveraged longs, leaving shorts crowded under $46,000 with sellers spent.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
console.log(call);
