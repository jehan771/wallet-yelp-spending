import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ Five years, zero raises — I pay $11.99/mo so he can watch 'save money' videos ad-free with money he no longer has. Still, he's mine, the lovable leak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
