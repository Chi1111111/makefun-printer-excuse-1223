import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const printerLine: string =
  "I printed your 40-page report perfectly, then ate page 17 because nobody had thanked me for the first sixteen.";

function resolveOut(): string {
  const given = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (given) return given;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

function guard(line: string): void {
  if (line.startsWith('"') || line.endsWith('"')) {
    throw new Error("no wrapping quotes allowed");
  }
  if (/[\r\n]/.test(line)) throw new Error("keep it to a single line");
  if (line.length > 160) throw new Error(`too long: ${line.length}/160`);
  if (!line.startsWith("I ")) throw new Error("printer speaks in first person");
  if (line.length < 20) throw new Error("too thin to be a proper grievance");
}

guard(printerLine);
const dir = resolveOut();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), printerLine + "\n", "utf8");
console.log(`entry.txt written to ${dir}`);
console.log(`${printerLine.length} characters`);
console.log(printerLine);
