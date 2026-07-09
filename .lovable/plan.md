# Swamitva — Build Plan

A trusted ownership infrastructure for Indian land records. Asset-centric (every parcel is a digital asset), not document-centric.

## Design Language

- **Palette**: Deep blue (`#0B2545` primary), white surfaces, subtle saffron accent (`#F2994A`), success green, neutral grays. Government-grade, not crypto.
- **Typography**: Inter for UI + IBM Plex Serif for parcel IDs/numerics (Zerodha-style monospaced numerics).
- **Feel**: DigiLocker trust + Zerodha clarity + Linear simplicity. Crisp dividers, generous whitespace, restrained motion (subtle fades, no flashy gradients).

## Scope (v1)

Static React app with a realistic mock UP land dataset (seeded JSON). No backend yet — search/filter/timeline all run client-side over the seed file so the experience feels real and complete.

### Routes
- `/` — Landing: hero, key stats, feature highlights, footer.
- `/search` — Search land records (district / tehsil / village / plot / owner / parcel ID), fast filterable table with status chips.
- `/parcel/$parcelId` — **Parcel Profile** (the heart). Top summary + verification badge + tabs:
  - Overview (key facts, current owner card, trust score)
  - Ownership Timeline (Git/Linear-inspired vertical timeline with event type, authority, docs, status)
  - Documents (vault grouped by category, PDF preview placeholder, hash, verification)
  - Verification (5 verification indicators + 0–100 trust score breakdown)
  - Map (SVG parcel boundary mock with adjacent parcels, sidebar)
  - Audit Log (immutable change list)
  - Ownership Graph (lineage as a vertical node graph)
- `/dashboard` — Government Dashboard: pending verifications, disputes, recent changes, docs awaiting review (read-only mock).
- `/coming-soon` (or section on landing) — Future modules grid (Transfer, Escrow, Inheritance, Mortgage, Vehicle Registry, Marketplace, Tokenization, Cross-State).

### Mock Dataset (seeded in `src/data/`)
- **50 parcels** across UP districts (Lucknow, Varanasi, Prayagraj, Kanpur Nagar, Meerut, Agra, Gorakhpur), with tehsil + village.
- **20 unique owners** with realistic names, father's name, Aadhaar-masked IDs.
- Ownership transfers, inheritance events, mutation approvals, court disputes, document records, boundary coordinates.
- Internally consistent: each parcel's timeline events reference real owner IDs; current owner matches latest event; audit log derived from events; trust score derived from verification flags.
- Verification statuses distributed: Verified, Pending, Disputed, Frozen by Court, Under Review.

### Components
- `StatCard`, `VerificationBadge`, `TrustScore`, `TimelineEvent`, `DocumentCard`, `ParcelMap` (SVG), `OwnershipGraph`, `SearchBar`, `ParcelRow`, `Tabs`, top nav + footer.
- Built on shadcn primitives (Card, Tabs, Badge, Input, Table, Progress) with custom variants for the government aesthetic.

## Technical Notes
- TanStack Start file-based routes; each route gets its own `head()` SEO.
- Design tokens defined in `src/styles.css` `@theme` (deep blue, saffron, success, etc.) — no ad-hoc colors in components.
- Dataset is a single typed TS module so timelines/audit/graph all derive from one source of truth.
- No backend / Lovable Cloud needed for v1.

## Out of scope (placeholders only)
- Real auth / role-based access for officials.
- Real PDF rendering (show metadata + preview frame).
- Real geospatial map tiles (SVG mock with future "Satellite / Boundary Verification" toggles disabled).
- Future modules show "Coming soon" cards.

Ready to build on approval.