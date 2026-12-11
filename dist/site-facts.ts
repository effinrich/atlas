// GENERATED FROM @effinrich/atlas v1.5.1 (2026-12-10)
// surface: site
// DO NOT EDIT BY HAND. Run: npm run generate -w @effinrich/atlas
export const ATLAS = {
  "version": "1.5.1",
  "updated": "2026-12-10",
  "npm": {
    "packages": 11,
    "downloads12mo": 14504,
    "floor": "14,504+",
    "mcpPair12mo": 8313,
    "measuredAt": "2026-12-10"
  },
  "uiKit": {
    "name": "ForgeKit UI",
    "url": "https://ui.forgekit.cloud",
    "repo": "https://github.com/effinrich/forgekit-ui",
    "npm": "https://www.npmjs.com/package/forgekit-ui",
    "version": "0.1.5",
    "license": "MIT",
    "components": 85,
    "pageBlocks": 10,
    "stories": 95,
    "mcpTools": 7,
    "mcpResources": 4,
    "downloads12mo": 1291,
    "themes": 2
  },
  "till": {
    "name": "Till",
    "url": "https://github.com/effinrich/till-tip-tracker",
    "stack": "Expo, NativeWind, Supabase, Clerk",
    "testFiles": 11,
    "features": "on-device receipt OCR, offline sync with an outbox and a merge policy",
    "status": "in TestFlight"
  },
  "hira": {
    "name": "Hira",
    "testFiles": 29,
    "featureModules": 5,
    "stack": "Expo, TanStack DB, Firebase, Cloudflare Worker",
    "offline": "durable offline transactions",
    "quality": "a CI check that fails the build when a quality gate is loosened",
    "agents": "architect, implementer, QA"
  },
  "portfolioKit": {
    "name": "portfolio",
    "repo": "https://github.com/effinrich/portfolio",
    "components": 46,
    "figmaConnectors": 24,
    "storybookEntries": 88,
    "storybookStories": 64,
    "storybookGroups": 24,
    "stateComponents": 18,
    "transitionComponents": 18,
    "animatedComponents": 14
  },
  "skills": [
    {
      "name": "forgekit-ui",
      "install": "npx skills add effinrich/forgekit-ui",
      "note": "teaches an agent the design system, the registry and the zero-inline-style contract"
    },
    {
      "name": "feature-based-architecture",
      "install": "npx skills add effinrich/feature-based-skill --skill feature-based-architecture -g -a cursor -a claude-code -a codex -a windsurf -y",
      "note": "the portable architecture skill"
    }
  ],
  "sites": [
    {
      "url": "https://richtillman.xyz",
      "live": true,
      "note": "the site"
    },
    {
      "url": "https://richtillman.xyz/design-engineer/",
      "live": false,
      "note": "the portfolio page, pending deploy"
    },
    {
      "url": "https://ui.forgekit.cloud",
      "live": true,
      "note": "the UI kit documentation site"
    },
    {
      "url": "https://forgekit.cloud",
      "live": true,
      "note": "the CLI and MCP hub"
    },
    {
      "url": "https://ghostcraft.app",
      "live": true,
      "note": "the AI writing studio"
    }
  ],
  "packages": [
    {
      "name": "forgekit-storybook-mcp",
      "version": "1.4.0",
      "license": "MIT",
      "downloads12mo": 7944,
      "role": "MCP server exposing Storybook metadata to agents"
    },
    {
      "name": "forgekit-figma-mcp",
      "version": "0.1.0",
      "license": "MIT",
      "downloads12mo": 369,
      "role": "MCP server syncing Figma tokens to design systems"
    },
    {
      "name": "forgekit-radix-mcp",
      "version": "0.1.0",
      "license": "MIT",
      "downloads12mo": 407,
      "role": "MCP server exposing Radix APIs and a11y contracts"
    },
    {
      "name": "forgekit-ui",
      "version": "0.1.5",
      "license": "MIT",
      "downloads12mo": 1291,
      "role": "React component kit on Ark UI v5 and Panda CSS v2, prop-driven API since 2026-12-03"
    },
    {
      "name": "@effinrich/figma-drift",
      "version": "0.2.2",
      "license": "MIT",
      "downloads12mo": 375,
      "role": "bidirectional drift detection between shipped React and source Figma"
    },
    {
      "name": "@effinrich/nx-storybook",
      "version": "0.1.0",
      "license": "MIT",
      "downloads12mo": 283,
      "role": "Nx plugin generating Storybook stories"
    },
    {
      "name": "@effinrich/forgekit-storybook-plugin",
      "version": "2.1.2",
      "license": "MIT",
      "downloads12mo": 897,
      "role": "auto-generates stories and interaction tests"
    },
    {
      "name": "@nx-oxc/nx",
      "version": "0.0.1",
      "license": "MIT",
      "downloads12mo": 1622,
      "role": "Nx plugin for oxlint and oxfmt"
    },
    {
      "name": "spec-stack",
      "version": "0.12.3",
      "license": "MIT",
      "downloads12mo": 678,
      "role": "bootstrap CLI for the spec-stack multi-agent harness"
    },
    {
      "name": "@effinrich/ui",
      "version": "2.0.16",
      "license": "MIT",
      "downloads12mo": 477,
      "role": "design system shipped in 2022"
    },
    {
      "name": "storybook-design-system",
      "version": "0.1.0",
      "license": "MIT",
      "downloads12mo": 161,
      "role": "first isolated design system, 2021"
    }
  ]
}
export default ATLAS
