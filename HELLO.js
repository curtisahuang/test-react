/**
 * Quick Node script to demonstrate running code.
 * Prints environment info, a timestamp, and a tiny computation.
 */

import { readFileSync } from "node:fs";

function main() {
  const ts = new Date().toISOString();
  const sum = Array.from({ length: 10 }, (_, i) => i + 1).reduce((a, b) => a + b, 0);

  // Read package.json name (if present)
  let pkgName = "(no package.json)";
  try {
    const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));
    pkgName = pkg.name ?? pkgName;
  } catch {
    // ignore
  }

  console.log(JSON.stringify({
    timestamp: ts,
    node: process.version,
    project: pkgName,
    demo: {
      message: "Hello from HELLO.js",
      sum_1_to_10: sum,
    }
  }, null, 2));
}

main();