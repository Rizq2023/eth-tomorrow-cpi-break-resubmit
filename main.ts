// ETH call for the next trading day, written to the gate's entry file.
// The desk view: a cooler CPI print reprices January hike odds down,
// ETH breaks the prior day's high, and covering shorts extend the move.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const call =
  "From $1,511.58, ETH rises Dec 10, 2026: 13:30 UTC CPI -0.1% m/m vs +0.4% prior, core +0.2% vs +0.3%, cuts Jan hike odds from 75.9%, breaking $1,540.27 toward $1,609.71 (half Dec 9's $138.87 range) as shorts cover. Wrong below $1,428.19.";

const outPath = "/output/entry.txt";

function checkCall(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("call must not be blank or whitespace only");
  }
  if (text !== text.trim()) {
    throw new Error("call must not carry leading or trailing whitespace");
  }
  if (/\s{2,}/.test(text) || text.includes("\n")) {
    throw new Error("call must stay on one line with single spaces");
  }
  const sentences = text.split(". ").length;
  if (sentences < 1 || sentences > 2) {
    throw new Error(`call has ${sentences} sentences, brief allows one or two`);
  }
  if (text.length > 240) {
    throw new Error(`call is ${text.length} characters, over the 240 gate`);
  }
}

checkCall(call);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, call, "utf8");

const readBack = readFileSync(outPath, "utf8");
if (readBack !== call) {
  throw new Error("read-back does not match the call that was written");
}
checkCall(readBack);
console.log(`verified ${readBack.length} characters at ${outPath}`);
