# 🚀 SEO Launchpad

> A Claude Code skill that bootstraps production-grade SEO for any web project — and teaches the owner how to keep growing rankings month after month.

Built and maintained by **[LogicFlow](https://github.com/logicflow123)**.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## What this is

A drop-in skill for [Claude Code](https://claude.com/claude-code) that takes a project from "Google barely sees it" to:

- ✅ Crawl-ready (robots, sitemap, canonical URLs)
- ✅ Schema-complete (Organization, WebSite, LocalBusiness, Service, FAQ, BreadcrumbList, Article, Product, HowTo)
- ✅ AI-Overview eligible (FAQ schema, question-led H2s, 50-70 word direct answers)
- ✅ GEO ready (llms.txt for ChatGPT, Perplexity, Claude, Gemini)
- ✅ Local SEO ready (LocalBusiness schema + Google Business Profile setup guide)
- ✅ Performance-aware (Core Web Vitals targets baked into the playbook)
- ✅ Maintainable (12-week growth playbook + monthly review checklist)

It works for Next.js (primary focus), Astro, Nuxt, plain HTML, and WordPress.
It speaks Hebrew and English natively. Hebrew/RTL gotchas are documented.

---

## When the skill triggers

Claude Code will auto-invoke this skill when you say things like:

- "set up SEO", "improve SEO", "SEO audit", "SEO checklist"
- "make my site rank", "I want to rank #1 for X"
- "תקן SEO", "תשתית SEO", "שיפור SEO", "להופיע בגוגל"
- "GEO", "AI search optimization"
- ...or when you paste a Google Search Console screenshot

---

## Install

### One-line install (recommended)

```bash
git clone https://github.com/logicflow123/seo-launchpad.git ~/.claude/skills/seo-launchpad
```

That's it. Claude Code auto-discovers skills in `~/.claude/skills/`.

### Manual install

1. Download or clone this repo
2. Copy the `seo-launchpad/` folder to one of:
   - **Global** (works in all projects): `~/.claude/skills/seo-launchpad/`
   - **Per-project** (only this repo): `<project>/.claude/skills/seo-launchpad/`
3. Restart Claude Code (or reload the workspace)

---

## How to use

Just talk naturally. Once installed:

```
"Set up SEO for my Next.js site"
"My ChatGPT and Perplexity aren't citing my site — fix that"
"תקן את ה-SEO לאתר שלי"
"אני רוצה להופיע ראשון בגוגל לחיפוש 'מעצב אתרים בתל אביב'"
"My GSC shows lots of impressions but no clicks — what's wrong?"
```

Claude will:
1. Read the project to detect stack + business type + language
2. Run an audit
3. **Write actual files** to your repo (robots.txt, sitemap, JSON-LD schemas, llms.txt, manifest, etc.)
4. Hand you a 12-week playbook for ongoing growth
5. Walk you through Google Search Console setup if needed

---

## What's inside

```
seo-launchpad/
├── SKILL.md                           # main workflow Claude follows
├── REFERENCE.md                       # deep playbook (every schema, every gotcha)
├── README.md                          # this file
├── LICENSE                            # MIT
├── templates/
│   ├── robots.txt                     # robots template (block /admin, allow images)
│   ├── sitemap.ts                     # Next.js App Router sitemap
│   ├── manifest.ts                    # PWA manifest
│   ├── nextjs-metadata-helpers.ts     # typed metadata generators
│   ├── schemas.ts                     # 10 JSON-LD generators (Org, LocalBusiness, ...)
│   └── llms.txt                       # llms.txt template for AI crawlers
├── checklists/
│   ├── pre-launch.md                  # 30-min pre-launch SEO check
│   └── monthly.md                     # 1-2hr monthly review playbook
└── guides/
    └── google-search-console-setup.md # 15-min GSC setup walkthrough
```

---

## What it WON'T do

Honest about scope. This skill won't:

- ❌ Write your content (no fake expertise)
- ❌ Buy backlinks (Google penalizes these)
- ❌ Fake reviews / aggregateRating (Google detects, penalizes)
- ❌ Set up Google Business Profile for you (manual, owner-only)
- ❌ Guarantee #1 rankings (rankings = competition × authority × time)

What it WILL do is hand you the technical 70% that gets sites stuck on page 3 — sized so you can actually run the remaining 30% (content + authority + time).

---

## Why this exists

Most "SEO advice" online falls into two failure modes:
1. **Generic** ("make sure to add a sitemap!") — useless without specifics
2. **Spam-tactic** ("use 47 PBN links!") — gets you penalized

This skill is the middle path: opinionated, specific, evidence-based 2026 best practices that actually work in production. Built from real client work, not blog-recycled tips.

---

## Roadmap / What's coming

- Templates for Astro, Nuxt, SvelteKit, Remix
- Auto-generated OG image templates
- Schema validators (run locally before deploy)
- Multi-language site support (more than just Hebrew/English)
- WordPress plugin equivalent
- GSC API integration (fetch performance data automatically)

PRs welcome.

---

## License

MIT. Free to fork, modify, redistribute. If this skill helps your project rank, a star on this repo or a credit mention is appreciated, never required.

---

## Built by LogicFlow

[LogicFlow](https://github.com/logicflow123) builds production-grade web infrastructure for founders who don't want to outsource the whole stack.

If you want SEO done for you (instead of by you), [reach out](mailto:taltal190002@gmail.com).

If you want to learn how to do SEO yourself — this skill is the playbook.

Either way, build something worth ranking.
