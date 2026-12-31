// Byte Golf v1.1: swap the case of every ASCII letter (Node 22, no dependencies).
// Reads /input files to /output, a file argument to stdout, or stdin to stdout.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const swap = (s: string) =>
  s.replace(/[a-zA-Z]/g, (c) => (c <= "Z" ? c.toLowerCase() : c.toUpperCase()));
const finish = (s: string) => (s === "" ? "\n" : s.replace(/\n*$/, "\n"));
if (existsSync("/input")) {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input"))
    writeFileSync("/output/" + f.replace(/\.in$/, ".out"), finish(swap(readFileSync("/input/" + f, "utf8"))));
} else if (process.argv[2]) {
  process.stdout.write(finish(swap(readFileSync(process.argv[2], "utf8"))));
} else {
  let s = "";
  process.stdin.on("data", (d) => (s += d)).on("end", () => process.stdout.write(finish(swap(s))));
}
