#!/usr/bin/env node
// Reads atlas.json and emits one derived artifact per consumer surface.
// Every number that appears in a surface comes from here, so there is one
// place to change it and one place to check it.

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const atlas = JSON.parse(readFileSync(join(root, "atlas.json"), "utf8"))
const m = atlas.measures
const out = join(root, "dist")
mkdirSync(out, { recursive: true })
const uiKitPkg = atlas.packages.find((p) => p.name === "forgekit-ui")

const banner = (surface) =>
  [
    `GENERATED FROM @effinrich/atlas v${atlas.atlasVersion} (${atlas.updated})`,
    `surface: ${surface}`,
    "DO NOT EDIT BY HAND. Run: npm run generate -w @effinrich/atlas"
  ].join("\n")

// 1. The site: a typed module the studio imports.
const site = {
  version: atlas.atlasVersion,
  updated: atlas.updated,
  npm: {
    packages: m.publishedNpmPackages.value,
    downloads12mo: m.npmDownloads12mo.value,
    floor: m.npmDownloads12moFloor.value,
    mcpPair12mo: m.mcpPairDownloads12mo.value
  },
  uiKit: {
    name: "ForgeKit UI",
    url: "https://ui.forgekit.cloud",
    repo: "https://github.com/effinrich/forgekit-ui",
    npm: "https://www.npmjs.com/package/forgekit-ui",
    version: uiKitPkg.version,
    license: uiKitPkg.license,
    components: m.forgekitUiComponents.value,
    pageBlocks: m.forgekitUiPageBlocks.value,
    stories: m.forgekitUiStories.value,
    mcpTools: m.forgekitUiMcpTools.value,
    mcpResources: m.forgekitUiMcpResources.value,
    downloads12mo: m.forgekitUiDownloads12mo.value,
    themes: m.forgekitUiThemes.value
  },
  skills: atlas.skills.map((s) => ({ name: s.name, install: s.install, note: s.note })),
  sites: atlas.sites.map((s) => ({ url: s.url, live: s.live, note: s.note })),
  packages: atlas.packages.map((p) => ({ name: p.name, version: p.version, license: p.license, downloads12mo: p.downloads12mo, role: p.role }))
}
writeFileSync(
  join(out, "site-facts.ts"),
  ["// " + banner("site"), "export const ATLAS = " + JSON.stringify(site, null, 2), "export default ATLAS", ""].join("\n")
)

// 2. The resume: flat display strings the builder substitutes.
const resume = {
  version: atlas.atlasVersion,
  updated: atlas.updated,
  values: {
    rhComponents: String(m.rhComponents.value),
    freebirdComponents: String(m.freebirdComponents.value),
    pineappleUsers: m.pineappleUsers.value,
    devTimeReduction: String(m.devTimeReduction.value),
    renderOverheadReduction: String(m.renderOverheadReduction.value),
    npsLift: String(m.npsLift.value),
    infraCostCut: String(m.infraCostCut.value),
    revenueLiftMonthly: m.revenueLiftMonthly.value,
    engineersLed: m.engineersLed.value,
    publishedPackages: String(m.publishedNpmPackages.value),
    npmDownloadsFloor: m.npmDownloads12moFloor.value,
    uiKitComponents: String(m.forgekitUiComponents.value),
    uiKitPageBlocks: String(m.forgekitUiPageBlocks.value),
    uiKitStories: String(m.forgekitUiStories.value),
    uiKitMcpTools: String(m.forgekitUiMcpTools.value),
    uiKitMcpResources: String(m.forgekitUiMcpResources.value),
    uiKitVersion: uiKitPkg.version
  },
  strings: {
    publishedPackagesLower: "eleven",
    publishedPackagesTitle: "Eleven",
    publishedPackagesWord: "eleven published npm packages",
    publishedPackagesTitleWord: "Eleven published npm packages",
    uiKitSentence: `${m.forgekitUiComponents.value} components on Ark UI v5 and Panda CSS v2, with a machine-readable registry, an agent skill, and an MCP server with ${m.forgekitUiMcpTools.value} tools and ${m.forgekitUiMcpResources.value} resources`,
    uiKitDownloads: `${m.forgekitUiDownloads12mo.value} npm downloads since 30 Nov`
  }
}
writeFileSync(join(out, "resume-facts.json"), JSON.stringify(resume, null, 2) + "\n")

// 3. The portfolio page: the facts block for the ForgeKit UI work card.
const portfolio = [
  "<!-- atlas:begin forgekit-ui -->",
  `<div class="tagrow"><span class="tag">${m.forgekitUiComponents.value} components</span><span class="tag">${m.forgekitUiPageBlocks.value} page blocks</span><span class="tag">${m.forgekitUiMcpTools.value} MCP tools</span><span class="tag">${m.forgekitUiStories.value} stories</span></div>`,
  "<!-- atlas:end forgekit-ui -->"
].join("\n")
writeFileSync(join(out, "portfolio-facts.html"), portfolio + "\n")

// 4. npm READMEs: the facts block every package README can carry.
const npmReadme = [
  "<!-- atlas:begin -->",
  `**${m.forgekitUiComponents.value} components. ${m.forgekitUiPageBlocks.value} open-code page blocks. ${m.forgekitUiMcpTools.value} MCP tools, ${m.forgekitUiMcpResources.value} resources. ${m.forgekitUiDownloads12mo.value} downloads since 30 Nov.**`,
  "<!-- atlas:end -->"
].join("\n")
writeFileSync(join(out, "npm-readme-facts.md"), npmReadme + "\n")

console.log("generated:", readdirSync(out).join(", "))