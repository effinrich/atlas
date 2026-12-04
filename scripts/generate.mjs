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
  ]
    .map((line) => `// ${line}`)
    .join("\n")

// 1. The site: a typed module the studio imports.
const site = {
  version: atlas.atlasVersion,
  updated: atlas.updated,
  npm: {
    packages: m.publishedNpmPackages.value,
    downloads12mo: m.npmDownloads12mo.value,
    floor: m.npmDownloads12moFloor.value,
    mcpPair12mo: m.mcpPairDownloads12mo.value,
    measuredAt: m.npmDownloads12mo.measuredAt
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
  till: {
    name: "Till",
    url: "https://github.com/effinrich/till-tip-tracker",
    stack: "Expo, NativeWind, Supabase, Clerk",
    testFiles: m.tillTestFiles.value,
    features: "on-device receipt OCR, offline sync with an outbox and a merge policy",
    status: "in TestFlight"
  },
  hira: {
    name: "Hira",
    testFiles: m.hiraTestFiles.value,
    featureModules: m.hiraFeatureModules.value,
    stack: "Expo, TanStack DB, Firebase, Cloudflare Worker",
    offline: "durable offline transactions",
    quality: "a CI check that fails the build when a quality gate is loosened",
    agents: "architect, implementer, QA"
  },
  portfolioKit: {
    name: "portfolio",
    repo: "https://github.com/effinrich/portfolio",
    components: m.portfolioComponents.value,
    figmaConnectors: m.portfolioFigmaConnectors.value,
    storybookEntries: m.portfolioStorybookEntries.value,
    storybookStories: m.portfolioStorybookStories.value,
    storybookGroups: m.portfolioStorybookGroups.value,
    stateComponents: m.portfolioStateComponents.value,
    transitionComponents: m.portfolioTransitionComponents.value,
    animatedComponents: m.portfolioAnimatedComponents.value
  },
  skills: atlas.skills.map((s) => ({ name: s.name, install: s.install, note: s.note })),
  sites: atlas.sites.map((s) => ({ url: s.url, live: s.live, note: s.note })),
  packages: atlas.packages.map((p) => ({ name: p.name, version: p.version, license: p.license, downloads12mo: p.downloads12mo, role: p.role }))
}
writeFileSync(
  join(out, "site-facts.ts"),
  [banner("site"), "export const ATLAS = " + JSON.stringify(site, null, 2), "export default ATLAS", ""].join("\n")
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

// 3. The portfolio page. Every measured number on it is a named block, so
// nothing that can drift sits outside a block the gate checks.
const block = (name, ...lines) =>
  [`<!-- atlas:begin ${name} -->`, ...lines, `<!-- atlas:end ${name} -->`].join("\n")

const portfolioBlocks = [
  block(
    "forgekit-ui.rail",
    `      <a href="https://www.npmjs.com/package/forgekit-ui" target="_blank" rel="noopener">forgekit-ui@${uiKitPkg.version}</a>`
  ),
  block(
    "forgekit-ui.meta",
    `      <div><dt>Design systems</dt><dd>${m.rhComponents.value} components in production</dd></div>`,
    `      <div><dt>Live Storybook</dt><dd>${m.portfolioStorybookEntries.value} entries · ${m.portfolioStorybookGroups.value} components</dd></div>`,
    `      <div><dt>Public components</dt><dd>${m.portfolioComponents.value} in <code>portfolio</code></dd></div>`
  ),
  block(
    "system.metrics",
    `      <div class="card"><div class="n">${m.rhComponents.value}</div><div class="t">Components</div><div class="d">Shipped design system with a documented token architecture and a Figma library kept in step with code.</div></div>`,
    `      <div class="card"><div class="n">${m.devTimeReduction.value}%</div><div class="t">Less dev time</div><div class="d">Measured reduction in per-feature implementation time against hand-built UI.</div></div>`,
    `      <div class="card"><div class="n">${m.renderOverheadReduction.value}%</div><div class="t">Less render overhead</div><div class="d">Render-overhead reduction from moving to a shared, predictable component layer.</div></div>`,
    `      <div class="card"><div class="n">${m.redesignHealthEngineers.value}</div><div class="t">Engineers</div><div class="d">The org a single component set had to serve without becoming a bottleneck.</div></div>`
  ),
  block(
    "history.table",
    `        <tr><td>Redesign Health</td><td>${m.rhComponents.value}-component design system, token architecture, Figma library</td><td>${m.devTimeReduction.value}% dev-time reduction, ${m.renderOverheadReduction.value}% render-overhead reduction, served ${m.redesignHealthEngineers.value} engineers</td></tr>`,
    `        <tr><td>Freebird</td><td>${m.freebirdComponents.value}-component system, B2B + B2C + React Native</td><td>One visual language across three product surfaces</td></tr>`,
    `        <tr><td>PHC Global</td><td>${m.phcSharedLibraries.value} shared libraries</td><td>${m.npsLift.value}% NPS increase, ${m.infraCostCut.value}% infrastructure-cost reduction</td></tr>`,
    `        <tr><td>Pineapple Finance</td><td>Shared UI across web and React Native</td><td>${m.pineappleMobilePerformance.value} mobile-performance increase, ${m.pineappleUsers.value} users</td></tr>`,
    `        <tr><td>FaceCake</td><td>Design system and front-end architecture</td><td>~${m.revenueLiftMonthly.value} in NARS subscription revenue</td></tr>`
  ),
  block(
    "system.storybook",
    `      A shadcn/ui-based system with Tailwind v4 and CSS-variable tokens, ${m.portfolioComponents.value} components, and a`,
    `      live Storybook of ${m.portfolioStorybookEntries.value} entries across ${m.portfolioStorybookGroups.value} of them. The Storybook build runs`,
    `      the accessibility addon as a gate, so a violation is a failed build rather than a comment in a`,
    `      review. That is the same <strong>WCAG 2.1 AA</strong> bar I hold client systems to.`
  ),
  block(
    "system.storybook-proof",
    `        <a href="https://6a06fa237708f9da65107759-puycxjsmyy.chromatic.com" target="_blank" rel="noopener">6a06fa237708f9da65107759-puycxjsmyy.chromatic.com</a>,`,
    `        ${m.portfolioStorybookGroups.value} component groups (Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card,`,
    `        Checkbox, Dialog, HoverCard, Input, Label, Popover, Progress, RadioGroup, Select,`,
    `        Separator, Skeleton, Slider, Switch, Tabs, Textarea, Toggle, Tooltip) with the`,
    `        a11y addon loaded.`
  ),
  block(
    "system.drift",
    `      In the live system, <strong>${m.portfolioStateComponents.value} of ${m.portfolioComponents.value} components</strong> render state as a`,
    `      <code>data-[state=...]</code> attribute, <strong>${m.portfolioTransitionComponents.value}</strong> carry transitions, and`,
    `      <strong>${m.portfolioAnimatedComponents.value}</strong> use the shared animation utilities. That's the measurement of`,
    `      how consistently the interaction model is applied, and it's countable, because the`,
    `      states are declared rather than improvised.`
  ),
  block(
    "system.storybook-variants",
    `        The live Storybook in section 01 has ${m.portfolioStorybookEntries.value} entries across ${m.portfolioStorybookGroups.value} components. Open`,
    `        <strong>Button</strong> (13 variants), <strong>Switch</strong> (5), <strong>Checkbox</strong> (5),`,
    `        <strong>Input</strong> (5), <strong>Badge</strong> (5) and <strong>Progress</strong> (4):`,
    `        those variant counts are states, not props.`
  ),
  block(
    "forgekit-ui.overview",
    `      <div class="card"><div class="n">A / 01</div><div class="t">Systems that scale across teams</div><div class="d">Architecture, component libraries, and adoption. ${m.rhComponents.value} components at Redesign Health; ${m.freebirdComponents.value} at Freebird, with Storybook, Chromatic, and shared libraries. Now publicly: ForgeKit UI, ${m.forgekitUiComponents.value} components on Ark UI and Panda CSS.</div></div>`
  ),
  block(
    "forgekit-ui.period",
    `        <span class="period">Public UI kit · v${uiKitPkg.version}</span>`
  ),
  block(
    "forgekit-ui.summary",
    `      <p class="sum">A React component kit built on Ark UI and Panda CSS v2, created by Rich: ${m.forgekitUiComponents.value} registered components, ${m.forgekitUiPageBlocks.value} reusable page blocks, and ${m.forgekitUiThemes.value} semantic themes. This portfolio's buttons, badges, cards and text fields are its published components.</p>`
  ),
  block(
    "forgekit-ui.outcome",
    "<dt>Outcome</dt>",
    `<dd>Published forgekit-ui@${uiKitPkg.version} with live documentation: ${m.forgekitUiComponents.value} components, ${m.forgekitUiPageBlocks.value} open-code page blocks, ${m.forgekitUiMcpTools.value} MCP tools and ${m.forgekitUiMcpResources.value} resources, ${m.forgekitUiStories.value} stories with interaction tests.</dd>`
  ),
  block(
    "forgekit-ui.links",
    `      <div class="links"><a href="https://ui.forgekit.cloud" target="_blank" rel="noopener">Live docs</a><a href="https://github.com/effinrich/forgekit-ui" target="_blank" rel="noopener">GitHub repo</a><a href="https://www.npmjs.com/package/forgekit-ui/v/${uiKitPkg.version}" target="_blank" rel="noopener">npm v${uiKitPkg.version}</a></div>`
  )
]
writeFileSync(join(out, "portfolio-facts.html"), portfolioBlocks.join("\n\n") + "\n")

// 4. npm READMEs: the facts block every package README can carry.
const npmReadme = [
  "<!-- atlas:begin -->",
  `**${m.forgekitUiComponents.value} components. ${m.forgekitUiPageBlocks.value} open-code page blocks. ${m.forgekitUiMcpTools.value} MCP tools, ${m.forgekitUiMcpResources.value} resources. ${m.forgekitUiDownloads12mo.value} downloads since 30 Nov.**`,
  "<!-- atlas:end -->"
].join("\n")
writeFileSync(join(out, "npm-readme-facts.md"), npmReadme + "\n")

console.log("generated:", readdirSync(out).join(", "))