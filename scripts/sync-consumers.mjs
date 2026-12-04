#!/usr/bin/env node
// Writes the generated blocks into a consumer file.
//
//   node scripts/sync-consumers.mjs --file ../richtillman-studio/apps/web/public/design-engineer/index.html
//
// It only touches what sits between the atlas markers. A marker the generator
// does not know about is left alone and reported, so a restructured page is a
// human decision and not a silent rewrite.

import { readFileSync, writeFileSync } from "node:fs"
import { join, dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)

const fileIndex = args.indexOf("--file")
if (fileIndex === -1 || !args[fileIndex + 1]) {
  console.error(
    "usage: node scripts/sync-consumers.mjs --file <path> [--blocks dist/portfolio-facts.html]"
  )
  process.exit(2)
}

const blocksIndex = args.indexOf("--blocks")
const generatedFile = blocksIndex === -1 ? "dist/portfolio-facts.html" : args[blocksIndex + 1]
const target = resolve(args[fileIndex + 1])

const generated = readFileSync(join(root, generatedFile), "utf8")
let content = readFileSync(target, "utf8")
let changed = 0
let missing = []

for (const match of generated.matchAll(
  /<!-- atlas:begin ([a-z0-9.-]+) -->\n[\s\S]*?<!-- atlas:end \1 -->/g
)) {
  const [whole, name] = match
  const next = whole.trim()
  if (content.includes(next)) continue

  const pattern = new RegExp(
    `<!-- atlas:begin ${name} -->\\n[\\s\\S]*?<!-- atlas:end ${name} -->`
  )
  if (!pattern.test(content)) {
    missing.push(name)
    continue
  }
  content = content.replace(pattern, () => next)
  changed += 1
}

if (missing.length) {
  console.error(`${target} has no marker for: ${missing.join(", ")}`)
  console.error("Add the markers, then run this again.")
  process.exit(1)
}

if (changed === 0) {
  console.log(`${target} already matches the generator.`)
} else {
  writeFileSync(target, content)
  console.log(`${target}: rewrote ${changed} block(s).`)
}
