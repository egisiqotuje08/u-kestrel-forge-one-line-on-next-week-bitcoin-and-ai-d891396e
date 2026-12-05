import { mkdirSync, writeFileSync } from "node:fs";

// Kestrel entry: one committed line, written exactly as judged.
// Mechanism: trading agents obey a login CAPTCHA's literal instruction as a
// market order. Chosen over the "SELL BTC TO CONTINUE" variant because its
// measured duel profile against the field's top references was stronger
// (BT 0.995, marginAvg +2.29 vs BT 0.962, +1.52; GPT prejudge 9.6 both).
const entry =
  "Thursday, Bitcoin falls 14% after 50,000 trading agents interpret the CAPTCHA phrase 'select all traffic lights' as a market sell order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
