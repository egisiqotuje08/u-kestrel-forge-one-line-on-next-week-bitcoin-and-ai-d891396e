import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Thursday, Bitcoin falls 14% after 50,000 trading agents interpret the CAPTCHA phrase 'select all traffic lights' as a market sell order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
