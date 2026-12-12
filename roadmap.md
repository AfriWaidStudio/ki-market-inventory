# Roadmap — Sabi interface redesign (audit-approved, 2026-10-28)

## Active request — Live Scanner (2026-12-12)
- [ ] Wake Lovable Cloud and verify auth/database availability.
- [ ] Add an authenticated scan that charges exactly 12 ONX, saves live P2P snapshots, and returns fee- and slippage-adjusted routes.
- [ ] Build the Scanner screen and navigation; add a concrete cost-rule test.
- [ ] Verify a saved live scan and desktop/mobile presentation.

Design direction: "Marketplace Editorial & Civic Utility" — gazette/ledger look, Newsreader display serif + Plus Jakarta Sans body + JetBrains Mono numerals.

## Phase 1 — Brand & layout harmonization
- [ ] Design tokens: editorial fonts (link in __root), ruled/gazette utilities in styles.css
- [ ] AppShell: grouped nav (Everyday / Ask Sabi / SmaiOnyix Field / account), better mobile bottom bar
- [ ] /auth: rebrand away from "KI Market Inventory"/"Waides KI", redirect authenticated users to /home
- [ ] /settings: move legacy exchange API-key forms into collapsed "Advanced" section; Sabi-first copy

## Phase 2 — Core market & pricing surfaces
- [ ] /home: morning-briefing dashboard, structured loading shimmer
- [ ] /market: PriceBoard with visual spread bar, trust tiers, cleaner filters + report flow

## Phase 3 — Shop & work ledgers
- [ ] /shop: quick-sale keypad, stock status badges, debtor cards with aging
- [ ] /work: featured hourly-rate normalizer, earnings summary

## Phase 4 — Care
- [ ] /care: pharmacy cards with distance/verification badges, dose-tracker reminders

## Phase 5 — Intelligence & metering
- [ ] /ask: rich result cards, polished out-of-Onyix state
- [ ] /beings: calmer, explained cards
- [ ] /onyix: visual fuel gauge, ledger styled as receipt

## Legacy (blocked earlier — backend was paused)
- [ ] Markets list, wholesale/retail, sample labels, votes, requests in DB (check backend availability)
- [ ] /market rebuild around trusted aggregates (needs above)

Decisions made (audit §11): legacy crypto → collapsed Advanced section, kept; Beings/Onyix → grouped under "SmaiOnyix Field" in nav; NGN stays default.
