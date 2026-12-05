import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Bitcoin jumps 9% Tuesday when an AI agent buys $2 billion of it to unlock free shipping on a $12 charging cable.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
