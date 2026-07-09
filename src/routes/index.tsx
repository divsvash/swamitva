import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  GitCommitVertical,
  FileCheck2,
  Layers,
  MapPinned,
  History,
  Search,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { stats, parcels, formatDate, formatArea } from "@/data/parcels";
import { VerificationBadge } from "@/components/verification-badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swamitva — Trusted Ownership for Every Asset" },
      { name: "description", content: "Verifiable ownership histories for land and real-world assets across India." },
      { property: "og:title", content: "Swamitva — Trusted Ownership for Every Asset" },
      { property: "og:description", content: "Verifiable ownership histories for land and real-world assets across India." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const featured = parcels.slice(0, 3);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 400px at 80% -10%, color-mix(in oklab, var(--color-saffron) 18%, transparent), transparent), radial-gradient(700px 400px at 10% -20%, color-mix(in oklab, var(--color-primary) 18%, transparent), transparent)",
          }}
        />
        <div className="container-page py-20 md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-saffron" />
            Trusted Ownership Infrastructure · Pilot for Uttar Pradesh
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
            Trusted Ownership for{" "}
            <span className="text-primary">Every Asset.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Swamitva creates verifiable ownership histories for land and
            real-world assets, making records transparent, secure, and
            auditable.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/search"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-95"
            >
              <Search className="h-4 w-4" /> Search Land Records
            </Link>
            <Link
              to="/parcel/$parcelId"
              params={{ parcelId: parcels[0].id }}
              className="inline-flex h-11 items-center gap-2 rounded-md border bg-card px-5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Explore Ownership History <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-4">
            {[
              { label: "Total Parcels Registered", value: stats.totalParcels.toLocaleString("en-IN") },
              { label: "Verified Ownership Records", value: stats.verifiedRecords.toLocaleString("en-IN") },
              { label: "Documents Secured", value: stats.documentsSecured.toLocaleString("en-IN") },
              { label: "Ownership Events Recorded", value: stats.ownershipEvents.toLocaleString("en-IN") },
            ].map((s) => (
              <div key={s.label} className="bg-card px-5 py-6">
                <div className="font-serif-num text-3xl font-semibold text-foreground">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-page py-20">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              Built for permanence
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              Every parcel becomes a digital asset.
            </h2>
          </div>
          <p className="text-muted-foreground md:text-right">
            Current land record systems are document-centric. Swamitva is
            asset-centric — every parcel carries its own verified ownership
            history, documents, and audit trail.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
          {[
            { Icon: History, title: "Ownership Timeline", body: "Every transfer, mutation, and court action — captured chronologically." },
            { Icon: ShieldCheck, title: "Verified Records", body: "Multi-step verification: ownership, registry, mutation, boundary, documents." },
            { Icon: FileCheck2, title: "Digital Document Vault", body: "Khatauni, registry, mutation, tax receipts — all in one place, hashed for integrity." },
            { Icon: GitCommitVertical, title: "Immutable Audit Trail", body: "Who changed what, and when. Every action recorded permanently." },
            { Icon: MapPinned, title: "Geographic Parcel Mapping", body: "Boundaries, coordinates, and adjacent parcels for spatial verification." },
            { Icon: Layers, title: "Future-ready", body: "Transfer workflows, inheritance, mortgage, escrow — coming as the network grows." },
          ].map((f) => (
            <div key={f.title} className="bg-card p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                <f.Icon className="h-4 w-4" />
              </div>
              <div className="mt-4 font-medium">{f.title}</div>
              <div className="mt-1.5 text-sm text-muted-foreground">{f.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured parcels */}
      <section className="container-page pb-20">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              Live records
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Featured parcels
            </h2>
          </div>
          <Link
            to="/search"
            className="text-sm text-primary hover:underline"
          >
            Browse all records →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <Link
              key={p.id}
              to="/parcel/$parcelId"
              params={{ parcelId: p.id }}
              className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <div className="font-serif-num text-sm text-muted-foreground">{p.id}</div>
                <VerificationBadge status={p.status} />
              </div>
              <div className="mt-3 text-lg font-semibold tracking-tight">
                Plot {p.plotNumber} · {p.village}
              </div>
              <div className="text-sm text-muted-foreground">
                {p.tehsil}, {p.district}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Area · {formatArea(p.areaSqM)}</span>
                <span>Updated · {formatDate(p.lastUpdated)}</span>
              </div>
              <div className="mt-4 inline-flex items-center text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Open profile <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Coming soon */}
      <section className="border-t bg-muted/30">
        <div className="container-page py-20">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            Roadmap
          </div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            The next modules on the network
          </h2>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {[
              "Ownership Transfer Workflow",
              "Digital Escrow",
              "Inheritance Management",
              "Mortgage Tracking",
              "Vehicle Registry",
              "Property Marketplace",
              "Asset Tokenization",
              "Cross-State Registry Network",
            ].map((m) => (
              <div key={m} className="rounded-lg border bg-card p-4">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-saffron-foreground">
                  Coming soon
                </div>
                <div className="mt-1 text-sm font-medium">{m}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
