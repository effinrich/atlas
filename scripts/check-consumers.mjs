#!/usr/bin/env node
// The drift check. Every consumer surface has to contain what the generator
// produces for it. If a surface was edited by hand, or the atlas moved on
// without the surface moving with it, this exits non-zero.
//
// A block is the generator's output between its markers. A number that is not
// in a block is a number nobody checks, so the portfolio page keeps every
// measured fact inside one.

import { readFileSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const dist = join(root, "dist")
const read = (p) => readFileSync(p, "utf8")

const BLOCK_PATTERN = /<!-- atlas:begin ([a-z0-9.-]+) -->\n([\s\S]*?)<!-- atlas:end \1 -->/g

const blocksIn = (text) => {
  const blocks = new Map()
  for (const match of text.matchAll(BLOCK_PATTERN)) {
    blocks.set(match[1], match[0].trim())
  }
  return blocks
}

// Each consumer: where it lives, what the generator makes for it, and how to
// compare. "file" is a whole generated file, "block" is one generated block
// somewhere in the file, "blocks" is every named block in the file.
const CONSUMERS = [
  {
    name: "studio site facts",
    url: "https://raw.githubusercontent.com/effinrich/richtillman-studio/main/packages/ui/src/atlas.ts",
    generated: "dist/site-facts.ts",
    mode: "file"
  },
  {
    name: "forgekit-ui README",
    url: "https://raw.githubusercontent.com/effinrich/forgekit-ui/main/README.md",
    generated: "dist/npm-readme-facts.md",
    mode: "block"
  },
  {
    name: "studio portfolio page",
    url: "https://raw.githubusercontent.com/effinrich/richtillman-studio/main/apps/web/public/design-engineer/index.html",
    generated: "dist/portfolio-facts.html",
    mode: "blocks"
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

  const generated = read(join(root, consumer.generated)).trim()

  if (consumer.mode === "file") {
    if (live.trim() === generated) {
      console.log(`ok   ${consumer.name}`)
    } else {
      failures.push(`${consumer.name}: the file on main is not what the generator produces`)
    }
    continue
  }

  if (consumer.mode === "block") {
    if (live.includes(generated)) {
      console.log(`ok   ${consumer.name}`)
    } else {
      failures.push(`${consumer.name}: the atlas block does not match what the generator produces`)
    }
    continue
  }

  const wanted = blocksIn(generated)
  const present = blocksIn(live)
  let ok = true

  for (const [name, text] of wanted) {
    if (!live.includes(text)) {
      failures.push(`${consumer.name}: the ${name} block does not match what the generator produces`)
      ok = false
    }
  }
  for (const name of present.keys()) {
    if (!wanted.has(name)) {
      failures.push(`${consumer.name}: the ${name} block is not one the generator produces`)
      ok = false
    }
  }

  if (ok) console.log(`ok   ${consumer.name} (${wanted.size} blocks)`)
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
