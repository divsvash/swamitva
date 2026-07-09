import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Hash,
  Building2,
  User,
  Calendar,
  FileText,
  ShieldCheck,
  GitBranch,
  History,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Download,
  Eye,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { VerificationBadge } from "@/components/verification-badge";
import {
  parcelMap,
  ownerMap,
  formatArea,
  formatDate,
  eventTypeLabel,
  type Parcel,
  type ParcelEvent,
} from "@/data/parcels";

export const Route = createFileRoute("/parcel/$parcelId")({
  head: ({ params }) => {
    const p = parcelMap[params.parcelId];
    const title = p
      ? `${p.id} · Plot ${p.plotNumber}, ${p.village} — Swamitva`
      : "Parcel — Swamitva";
    return {
      meta: [
        { title },
        { name: "description", content: p ? `Ownership history, documents, verification, and audit log for ${p.id}.` : "Parcel profile on Swamitva." },
        { property: "og:title", content: title },
      ],
    };
  },
  loader: ({ params }) => {
    const p = parcelMap[params.parcelId];
    if (!p) throw notFound();
    return p;
  },
  component: ParcelProfile,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-semibold">Parcel not found</h1>
        <p className="mt-2 text-muted-foreground">This parcel ID isn’t in the registry.</p>
        <Link to="/search" className="mt-6 inline-flex text-primary hover:underline">
          ← Back to search
        </Link>
      </div>
    </div>
  ),
});

type TabKey = "overview" | "timeline" | "documents" | "verification" | "map" | "audit" | "graph";

function ParcelProfile() {
  const p = Route.useLoaderData();
  const owner = ownerMap[p.currentOwnerId];
  const [tab, setTab] = useState<TabKey>("overview");

  const tabs: { key: TabKey; label: string; Icon: typeof History }[] = [
    { key: "overview", label: "Overview", Icon: ClipboardList },
    { key: "timeline", label: "Ownership Timeline", Icon: History },
    { key: "documents", label: "Documents", Icon: FileText },
    { key: "verification", label: "Verification", Icon: ShieldCheck },
    { key: "map", label: "Map", Icon: MapPin },
    { key: "audit", label: "Audit Log", Icon: ClipboardList },
    { key: "graph", label: "Ownership Graph", Icon: GitBranch },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Summary header */}
      <section className="border-b bg-gradient-to-b from-muted/40 to-background">
        <div className="container-page py-8">
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to search
          </Link>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Hash className="h-3.5 w-3.5" />
                <span className="font-serif-num">{p.id}</span>
                <span>·</span>
                <span>Plot {p.plotNumber}</span>
                <span>·</span>
                <span>Khasra {p.khasra}</span>
              </div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                {p.village}, {p.tehsil}
              </h1>
              <div className="mt-1 text-muted-foreground">
                {p.district} District, Uttar Pradesh
              </div>
            </div>
            <VerificationBadge status={p.status} size="lg" />
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-4">
            <SummaryStat Icon={User} label="Current Owner" value={owner.name} sub={`S/o ${owner.fatherName}`} />
            <SummaryStat Icon={Building2} label="Area" value={formatArea(p.areaSqM)} sub={`${p.areaHectare} hectares`} />
            <SummaryStat Icon={MapPin} label="Coordinates" value={`${p.coordinates.lat}, ${p.coordinates.lng}`} sub="Survey of UP" />
            <SummaryStat Icon={Calendar} label="Last Updated" value={formatDate(p.lastUpdated)} sub={`Trust score · ${p.trustScore}/100`} />
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-14 z-30 border-b bg-background/90 backdrop-blur">
        <div className="container-page flex gap-1 overflow-x-auto">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-3 text-sm transition-colors ${
                tab === key
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
              {tab === key && (
                <span className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>
      </div>

      <section className="container-page py-10">
        {tab === "overview" && <OverviewTab parcel={p} />}
        {tab === "timeline" && <TimelineTab parcel={p} />}
        {tab === "documents" && <DocumentsTab parcel={p} />}
        {tab === "verification" && <VerificationTab parcel={p} />}
        {tab === "map" && <MapTab parcel={p} />}
        {tab === "audit" && <AuditTab parcel={p} />}
        {tab === "graph" && <GraphTab parcel={p} />}
      </section>

      <SiteFooter />
    </div>
  );
}

function SummaryStat({
  Icon, label, value, sub,
}: { Icon: typeof User; label: string; value: string; sub?: string }) {
  return (
    <div className="bg-card p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className="mt-2 truncate text-base font-semibold">{value}</div>
      {sub && <div className="mt-0.5 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

// ──────────── Overview ────────────
function OverviewTab({ parcel: p }: { parcel: Parcel }) {
  const owner = ownerMap[p.currentOwnerId];
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-xl border bg-card p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Current Owner
          </div>
          <div className="mt-3 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-semibold">{owner.name}</div>
              <div className="text-sm text-muted-foreground">
                S/o {owner.fatherName} · Aadhaar {owner.aadhaarMasked}
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <KV k="Owner ID" v={owner.id} />
            <KV k="Parcel ID" v={p.id} />
            <KV k="Plot Number" v={p.plotNumber} />
            <KV k="Khasra" v={p.khasra} />
            <KV k="Village" v={p.village} />
            <KV k="Tehsil" v={p.tehsil} />
            <KV k="District" v={p.district} />
            <KV k="Area" v={formatArea(p.areaSqM)} />
          </div>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Recent activity
          </div>
          <ul className="mt-4 divide-y">
            {p.events.slice(-4).reverse().map((e) => (
              <li key={e.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <div className="text-sm font-medium">{e.title}</div>
                  <div className="text-xs text-muted-foreground">{e.authority}</div>
                </div>
                <div className="text-xs font-serif-num text-muted-foreground">
                  {formatDate(e.date)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-6">
        <TrustCard parcel={p} />
        <div className="rounded-xl border bg-card p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Documents on file
          </div>
          <div className="mt-3 font-serif-num text-3xl font-semibold">
            {p.documents.length}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            Across {new Set(p.documents.map((d) => d.category)).size} categories
          </div>
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</div>
      <div className="mt-0.5 text-sm font-medium">{v}</div>
    </div>
  );
}

function TrustCard({ parcel: p }: { parcel: Parcel }) {
  const checks: { k: keyof Parcel["verifications"]; label: string }[] = [
    { k: "ownership", label: "Ownership Verified" },
    { k: "registry", label: "Registry Verified" },
    { k: "mutation", label: "Mutation Verified" },
    { k: "boundary", label: "Boundary Verified" },
    { k: "documentIntegrity", label: "Document Integrity Verified" },
  ];
  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Trust Score
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="font-serif-num text-4xl font-semibold">{p.trustScore}</div>
        <div className="text-sm text-muted-foreground">/ 100</div>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-primary"
          style={{ width: `${p.trustScore}%` }}
        />
      </div>
      <ul className="mt-5 space-y-2">
        {checks.map((c) =>
          p.verifications[c.k] ? (
            <li key={c.k} className="flex items-center gap-2 text-sm text-foreground">
              <CheckCircle2 className="h-4 w-4 text-success" /> {c.label}
            </li>
          ) : (
            <li key={c.k} className="flex items-center gap-2 text-sm text-muted-foreground">
              <XCircle className="h-4 w-4 text-destructive/70" /> {c.label}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

// ──────────── Timeline ────────────
function TimelineTab({ parcel: p }: { parcel: Parcel }) {
  const sorted = [...p.events].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
      <div className="relative">
        <div className="absolute bottom-0 left-[19px] top-0 w-px bg-border" />
        <ol className="space-y-6">
          {sorted.map((e) => (
            <TimelineRow key={e.id} e={e} />
          ))}
        </ol>
      </div>
      <aside className="space-y-4">
        <div className="rounded-xl border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            About this timeline
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            A permanent, chronological record of every ownership-related event
            on this parcel. Each entry is anchored to an approving authority and
            its supporting documents.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Events
          </div>
          <div className="mt-2 font-serif-num text-3xl font-semibold">{p.events.length}</div>
          <div className="mt-1 text-xs text-muted-foreground">
            From {formatDate(p.events[0].date)} to {formatDate(p.events[p.events.length - 1].date)}
          </div>
        </div>
      </aside>
    </div>
  );
}

function TimelineRow({ e }: { e: ParcelEvent }) {
  const from = e.fromOwnerId ? ownerMap[e.fromOwnerId] : null;
  const to = e.toOwnerId ? ownerMap[e.toOwnerId] : null;
  return (
    <li className="relative pl-12">
      <div className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-full border bg-card">
        <div className="h-2.5 w-2.5 rounded-full bg-primary" />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-primary">
              {eventTypeLabel(e.type)}
            </span>
            <span className="font-serif-num text-xs text-muted-foreground">
              {formatDate(e.date)}
            </span>
          </div>
          <VerificationBadge status={e.status === "disputed" ? "disputed" : e.status === "pending" ? "pending" : "verified"} />
        </div>
        <div className="mt-3 text-base font-semibold">{e.title}</div>
        {(from || to) && (
          <div className="mt-2 text-sm">
            {from && <span className="text-muted-foreground">{from.name}</span>}
            {from && to && <span className="mx-2 text-muted-foreground">→</span>}
            {to && <span className="font-medium">{to.name}</span>}
          </div>
        )}
        {e.note && <p className="mt-2 text-sm text-muted-foreground">{e.note}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>Approved by · <span className="text-foreground">{e.authority}</span></span>
          {e.documentIds && e.documentIds.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {e.documentIds.length} supporting document{e.documentIds.length > 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

// ──────────── Documents ────────────
function DocumentsTab({ parcel: p }: { parcel: Parcel }) {
  const [selectedId, setSelectedId] = useState(p.documents[0].id);
  const selected = p.documents.find((d) => d.id === selectedId)!;
  const grouped = p.documents.reduce<Record<string, typeof p.documents>>((acc, d) => {
    (acc[d.category] = acc[d.category] || []).push(d);
    return acc;
  }, {});

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <div className="space-y-6">
        {Object.entries(grouped).map(([cat, docs]) => (
          <div key={cat} className="rounded-xl border bg-card">
            <div className="border-b px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {cat}
            </div>
            <ul className="divide-y">
              {docs.map((d) => (
                <li key={d.id}>
                  <button
                    onClick={() => setSelectedId(d.id)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-muted/50 ${
                      selectedId === d.id ? "bg-primary/5" : ""
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium">{d.name}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">
                        {formatDate(d.date)} · {d.uploadedBy}
                      </div>
                    </div>
                    <VerificationBadge status={d.status === "disputed" ? "disputed" : d.status === "pending" ? "pending" : "verified"} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <div>
            <div className="text-sm font-semibold">{selected.name}</div>
            <div className="text-xs text-muted-foreground">{selected.category}</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-muted">
              <Eye className="h-3 w-3" /> Preview
            </button>
            <button className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-muted">
              <Download className="h-3 w-3" /> Download
            </button>
          </div>
        </div>
        <div className="grid gap-px bg-border md:grid-cols-2">
          <div className="bg-card p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Document preview
            </div>
            <div
              className="mt-3 flex aspect-[3/4] items-center justify-center rounded-md border bg-muted/30"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent 0 18px, color-mix(in oklab, var(--color-muted-foreground) 10%, transparent) 18px 19px)",
              }}
            >
              <div className="text-center">
                <FileText className="mx-auto h-8 w-8 text-muted-foreground" />
                <div className="mt-2 text-xs text-muted-foreground">
                  Secure PDF preview
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 bg-card p-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Metadata
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <Meta k="Document ID" v={selected.id} />
                <Meta k="Date" v={formatDate(selected.date)} />
                <Meta k="Uploaded by" v={selected.uploadedBy} />
                <Meta k="Status" v={selected.status} />
              </dl>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Integrity hash
              </div>
              <div className="mt-2 break-all rounded-md border bg-muted/40 px-3 py-2 font-mono text-xs">
                {selected.hash}
              </div>
              <div className="mt-2 inline-flex items-center gap-1 text-xs text-success">
                <CheckCircle2 className="h-3 w-3" /> Hash verified against registry
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium">{v}</dd>
    </div>
  );
}

// ──────────── Verification ────────────
function VerificationTab({ parcel: p }: { parcel: Parcel }) {
  const items: { k: keyof Parcel["verifications"]; label: string; desc: string }[] = [
    { k: "ownership", label: "Ownership Verified", desc: "Current owner matches latest registered transfer." },
    { k: "registry", label: "Registry Verified", desc: "Registered before Sub-Registrar with matching deed." },
    { k: "mutation", label: "Mutation Verified", desc: "Tehsildar-issued mutation order on record." },
    { k: "boundary", label: "Boundary Verified", desc: "Survey coordinates match Revenue Dept. records." },
    { k: "documentIntegrity", label: "Document Integrity Verified", desc: "All supporting documents pass hash verification." },
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-3">
        {items.map((i) => {
          const ok = p.verifications[i.k];
          return (
            <div key={i.k} className="flex items-start justify-between gap-4 rounded-xl border bg-card p-5">
              <div className="flex items-start gap-3">
                {ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 text-destructive/70" />
                )}
                <div>
                  <div className="font-medium">{i.label}</div>
                  <div className="mt-0.5 text-sm text-muted-foreground">{i.desc}</div>
                </div>
              </div>
              <span className={`text-xs font-medium ${ok ? "text-success" : "text-destructive"}`}>
                {ok ? "Passed" : "Not passed"}
              </span>
            </div>
          );
        })}
      </div>
      <TrustCard parcel={p} />
    </div>
  );
}

// ──────────── Map ────────────
function MapTab({ parcel: p }: { parcel: Parcel }) {
  const polyStr = (pts: [number, number][]) => pts.map(([x, y]) => `${x},${y}`).join(" ");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hovered, setHovered] = useState<string | null>(null);
  const [selectedAdj, setSelectedAdj] = useState<string | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [showVertices, setShowVertices] = useState(false);
  const [dragging, setDragging] = useState<{ x: number; y: number } | null>(null);

  // SVG view dimensions
  const VB = 100;
  const viewSize = VB / zoom;
  const vx = Math.max(0, Math.min(VB - viewSize, 50 - viewSize / 2 - pan.x));
  const vy = Math.max(0, Math.min(VB - viewSize, 50 - viewSize / 2 - pan.y));

  // approximate per-unit lat/lng offset (1 svg unit ≈ ~10m at this mock scale)
  const unitDeg = 0.00009;
  const toLatLng = (sx: number, sy: number) => {
    const dx = sx - p.map.centroid[0];
    const dy = sy - p.map.centroid[1];
    return {
      lat: +(p.coordinates.lat - dy * unitDeg).toFixed(6),
      lng: +(p.coordinates.lng + dx * unitDeg).toFixed(6),
    };
  };

  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const sx = vx + ((e.clientX - rect.left) / rect.width) * viewSize;
    const sy = vy + ((e.clientY - rect.top) / rect.height) * viewSize;
    setCursor({ x: +sx.toFixed(2), y: +sy.toFixed(2) });
    if (dragging) {
      const dx = ((e.clientX - dragging.x) / rect.width) * viewSize;
      const dy = ((e.clientY - dragging.y) / rect.height) * viewSize;
      setPan((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      setDragging({ x: e.clientX, y: e.clientY });
    }
  };

  const selected = p.map.adjacent.find((a) => a.id === selectedAdj);
  const selectedLatLng = selected
    ? toLatLng(
        selected.points.reduce((s, q) => s + q[0], 0) / selected.points.length,
        selected.points.reduce((s, q) => s + q[1], 0) / selected.points.length,
      )
    : null;
  const cursorLL = cursor ? toLatLng(cursor.x, cursor.y) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border bg-card p-4">
        {/* Toolbar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setZoom((z) => Math.min(4, +(z + 0.5).toFixed(2)))}
              className="rounded-md border px-2 py-1 hover:bg-muted"
            >
              Zoom +
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(2)))}
              className="rounded-md border px-2 py-1 hover:bg-muted"
            >
              Zoom −
            </button>
            <button
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              className="rounded-md border px-2 py-1 hover:bg-muted"
            >
              Reset
            </button>
            <span className="ml-2 font-serif-num text-muted-foreground">
              {zoom.toFixed(1)}×
            </span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <label className="inline-flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="h-3 w-3 accent-primary"
              />
              Labels
            </label>
            <label className="inline-flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={showVertices}
                onChange={(e) => setShowVertices(e.target.checked)}
                className="h-3 w-3 accent-primary"
              />
              Vertices
            </label>
          </div>
        </div>

        <div className="relative">
          <svg
            viewBox={`${vx} ${vy} ${viewSize} ${viewSize}`}
            className="aspect-square w-full rounded-md bg-muted/30"
            style={{ cursor: dragging ? "grabbing" : "grab" }}
            onMouseMove={onMove}
            onMouseLeave={() => {
              setCursor(null);
              setDragging(null);
            }}
            onMouseDown={(e) => setDragging({ x: e.clientX, y: e.clientY })}
            onMouseUp={() => setDragging(null)}
          >
            <defs>
              <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
                <path d="M5 0H0V5" fill="none" stroke="color-mix(in oklab, var(--color-border) 80%, transparent)" strokeWidth="0.2" />
              </pattern>
              <pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="2" stroke="var(--color-primary)" strokeWidth="0.4" opacity="0.45" />
              </pattern>
            </defs>
            <rect x={vx} y={vy} width={viewSize} height={viewSize} fill="url(#grid)" />

            {p.map.adjacent.map((a) => {
              const active = hovered === a.id || selectedAdj === a.id;
              const cx = a.points.reduce((s, q) => s + q[0], 0) / a.points.length;
              const cy = a.points.reduce((s, q) => s + q[1], 0) / a.points.length;
              return (
                <g key={a.id}>
                  <polygon
                    points={polyStr(a.points)}
                    fill={active
                      ? "color-mix(in oklab, var(--color-saffron) 22%, transparent)"
                      : "color-mix(in oklab, var(--color-muted) 50%, transparent)"}
                    stroke={active ? "var(--color-saffron)" : "var(--color-border)"}
                    strokeWidth={active ? 0.6 : 0.3}
                    onMouseEnter={() => setHovered(a.id)}
                    onMouseLeave={() => setHovered((h) => (h === a.id ? null : h))}
                    onClick={() => setSelectedAdj((s) => (s === a.id ? null : a.id))}
                    style={{ cursor: "pointer", transition: "fill 120ms" }}
                  />
                  {showLabels && (
                    <text
                      x={cx}
                      y={cy}
                      fontSize={2.4 / zoom}
                      textAnchor="middle"
                      fill="var(--color-muted-foreground)"
                      pointerEvents="none"
                    >
                      {a.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Main parcel */}
            <polygon
              points={polyStr(p.map.points)}
              fill="url(#hatch)"
              stroke="var(--color-primary)"
              strokeWidth={0.7}
            />
            <polygon
              points={polyStr(p.map.points)}
              fill="color-mix(in oklab, var(--color-primary) 12%, transparent)"
              stroke="var(--color-primary)"
              strokeWidth={0.7}
            />
            {showVertices &&
              p.map.points.map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r={0.8 / zoom} fill="var(--color-primary)" />
                  <text
                    x={x + 1}
                    y={y - 1}
                    fontSize={1.8 / zoom}
                    fill="var(--color-primary)"
                    pointerEvents="none"
                  >
                    V{i + 1}
                  </text>
                </g>
              ))}
            <circle cx={p.map.centroid[0]} cy={p.map.centroid[1]} r={0.9 / zoom} fill="var(--color-primary)" />
            {showLabels && (
              <text
                x={p.map.centroid[0]}
                y={p.map.centroid[1] - 2 / zoom}
                fontSize={2.6 / zoom}
                textAnchor="middle"
                fill="var(--color-primary)"
                fontWeight="600"
                pointerEvents="none"
              >
                {p.id}
              </text>
            )}

            {/* Compass */}
            <g transform={`translate(${vx + viewSize - 8} ${vy + 8})`}>
              <circle r="3" fill="var(--color-background)" stroke="var(--color-border)" strokeWidth="0.2" />
              <text y="-3.6" fontSize="1.8" textAnchor="middle" fill="var(--color-muted-foreground)">N</text>
              <path d="M0 -2.2 L0.8 1.6 L0 0.8 L-0.8 1.6 Z" fill="var(--color-primary)" />
            </g>
          </svg>

          {/* Cursor coords overlay */}
          {cursorLL && (
            <div className="pointer-events-none absolute bottom-2 left-2 rounded-md border bg-background/90 px-2 py-1 font-serif-num text-[11px] text-muted-foreground backdrop-blur">
              {cursorLL.lat}, {cursorLL.lng}
            </div>
          )}
          <div className="pointer-events-none absolute right-2 top-2 rounded-md border bg-background/90 px-2 py-1 text-[10px] uppercase tracking-wider text-muted-foreground backdrop-blur">
            Drag to pan · Click parcels
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Parcel
          </div>
          <div className="mt-2 font-serif-num text-lg">{p.id}</div>
          <div className="mt-1 text-sm text-muted-foreground">
            {p.village}, {p.tehsil}, {p.district}
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <Meta k="Owner" v={ownerMap[p.currentOwnerId].name} />
            <Meta k="Area" v={formatArea(p.areaSqM)} />
            <Meta k="Centroid" v={`${p.coordinates.lat}, ${p.coordinates.lng}`} />
            <Meta k="Vertices" v={String(p.map.points.length)} />
            <Meta k="Adjacent parcels" v={String(p.map.adjacent.length)} />
          </dl>
        </div>

        <div className="rounded-xl border bg-card">
          <div className="border-b px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Adjacent parcels
          </div>
          <ul className="divide-y">
            {p.map.adjacent.map((a) => {
              const active = selectedAdj === a.id || hovered === a.id;
              const ll = toLatLng(
                a.points.reduce((s, q) => s + q[0], 0) / a.points.length,
                a.points.reduce((s, q) => s + q[1], 0) / a.points.length,
              );
              return (
                <li key={a.id}>
                  <button
                    onMouseEnter={() => setHovered(a.id)}
                    onMouseLeave={() => setHovered((h) => (h === a.id ? null : h))}
                    onClick={() => setSelectedAdj((s) => (s === a.id ? null : a.id))}
                    className={`flex w-full items-start justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 ${
                      active ? "bg-saffron/10" : ""
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium">{a.label} boundary</div>
                      <div className="mt-0.5 font-serif-num text-xs text-muted-foreground">
                        {ll.lat}, {ll.lng}
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {a.points.length} pts
                    </span>
                  </button>
                </li>
              );
            })}
            {p.map.adjacent.length === 0 && (
              <li className="px-5 py-4 text-sm text-muted-foreground">
                No adjacent parcels on record.
              </li>
            )}
          </ul>
        </div>

        {selected && selectedLatLng && (
          <div className="rounded-xl border bg-card p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Selected · {selected.label}
            </div>
            <dl className="mt-3 space-y-2 text-sm">
              <Meta k="Direction" v={selected.label.replace("Adj. ", "")} />
              <Meta k="Centroid" v={`${selectedLatLng.lat}, ${selectedLatLng.lng}`} />
              <Meta k="Vertices" v={String(selected.points.length)} />
            </dl>
            <button
              onClick={() => setSelectedAdj(null)}
              className="mt-4 text-xs text-primary hover:underline"
            >
              Clear selection
            </button>
          </div>
        )}

        <div className="rounded-xl border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Future capabilities
          </div>
          <ul className="mt-3 space-y-2 text-sm">
            {["Satellite View", "Boundary Verification", "Ownership Layer"].map((x) => (
              <li key={x} className="flex items-center justify-between rounded-md border px-3 py-2 text-muted-foreground">
                {x}
                <span className="rounded bg-saffron/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-saffron-foreground">
                  Soon
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ──────────── Audit ────────────
function AuditTab({ parcel: p }: { parcel: Parcel }) {
  const log = [...p.events]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => ({
      ts: e.date,
      who: e.authority,
      action: e.title,
      ref: e.id,
    }));
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Timestamp</th>
            <th className="px-4 py-3 font-medium">Action</th>
            <th className="px-4 py-3 font-medium">Authority</th>
            <th className="px-4 py-3 font-medium">Reference</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {log.map((row) => (
            <tr key={row.ref}>
              <td className="px-4 py-3 font-serif-num text-muted-foreground">{formatDate(row.ts)}</td>
              <td className="px-4 py-3 font-medium">{row.action}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.who}</td>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{row.ref}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
        Audit entries are append-only. Records cannot be deleted or modified.
      </div>
    </div>
  );
}

// ──────────── Graph ────────────
function GraphTab({ parcel: p }: { parcel: Parcel }) {
  const ownerChain: string[] = [];
  for (const e of p.events) {
    if (e.toOwnerId && ownerChain[ownerChain.length - 1] !== e.toOwnerId) {
      ownerChain.push(e.toOwnerId);
    }
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border bg-card p-8">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Ownership lineage
        </div>
        <ol className="mt-8 flex flex-col items-center">
          {ownerChain.map((oid, idx) => {
            const o = ownerMap[oid];
            const last = idx === ownerChain.length - 1;
            return (
              <li key={oid + idx} className="flex w-full max-w-xs flex-col items-center">
                <div className={`w-full rounded-xl border p-4 text-center ${last ? "border-primary bg-primary/5" : "bg-card"}`}>
                  <div className="text-sm font-semibold">{o.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    S/o {o.fatherName}
                  </div>
                  {last && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-primary">
                      <CheckCircle2 className="h-3 w-3" /> Current owner
                    </div>
                  )}
                </div>
                {!last && <div className="my-2 h-6 w-px bg-border" />}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="space-y-4">
        <div className="rounded-xl border bg-card p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lineage depth
          </div>
          <div className="mt-2 font-serif-num text-3xl font-semibold">
            {ownerChain.length}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            Recorded owners since {formatDate(p.events[0].date)}
          </div>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Lineage is reconstructed from registered transfers and inheritance
            events. Each node corresponds to a verified owner on record.
          </p>
        </div>
      </div>
    </div>
  );
}
