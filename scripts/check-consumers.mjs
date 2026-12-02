#!/usr/bin/env node
// The drift check. Every consumer surface has to contain the block this
// generator produces for it. If a surface was edited by hand, or the atlas
// moved on without the surface moving with it, this exits non-zero.

import { readFileSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const dist = join(root, "dist")
const read = (p) => readFileSync(p, "utf8")

// Each consumer: where it lives, and the generated block that must be in it.
const CONSUMERS = [
  {
    name: "studio site facts",
    url: "https://raw.githubusercontent.com/effinrich/richtillman-studio/main/packages/ui/src/atlas.ts",
    generated: "dist/site-facts.ts",
    marker: "GENERATED FROM @effinrich/atlas"
  },
  {
    name: "studio portfolio page",
    url: "https://raw.githubusercontent.com/effinrich/richtillman-studio/main/apps/web/public/design-engineer/index.html",
    generated: "dist/portfolio-facts.html",
    marker: "atlas:begin forgekit-ui"
  },
  {
    name: "forgekit-ui README",
    url: "https://raw.githubusercontent.com/effinrich/forgekit-ui/main/README.md",
    generated: "dist/npm-readme-facts.md",
    marker: "atlas:begin"
  }
]

const failures = []

for (const consumer of CONSUMERS) {
  let live = ""
  try {
    const res = await fetch(consumer.url, { headers: { "user-agent": "atlas-drift-check" } })
    live = res.ok ? await res.text() : ""
  } catch (error) {
    failures.push(`${consumer.name}: could not fetch ${consumer.url} (${error.message})`)
    continue
  }
  if (!live) {
    failures.push(`${consumer.name}: ${consumer.url} did not return a file`)
    continue
  }
  const generated = read(join(dist, consumer.generated.split("/").pop()))
  if (!live.includes(consumer.marker)) {
    failures.push(`${consumer.name}: no atlas block found (looked for ${consumer.marker})`)
    continue
  }
  if (!live.includes(generated.trim())) {
    failures.push(`${consumer.name}: the atlas block does not match what the generator produces`)
    continue
  }
  console.log(`ok   ${consumer.name}`)
}

if (failures.length) {
  console.error("")
  for (const f of failures) console.error(`FAIL ${f}`)
  console.error("")
  console.error("the atlas and its consumers have drifted apart")
  process.exit(1)
}

console.log("")
console.log("every consumer matches the atlas")