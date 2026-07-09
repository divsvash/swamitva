import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { VerificationBadge } from "@/components/verification-badge";
import {
  parcels,
  stats,
  ownerMap,
  formatDate,
} from "@/data/parcels";
import {
  ClipboardCheck,
  AlertTriangle,
  Activity,
  FileSearch,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Government Dashboard — Swamitva" },
      { name: "description", content: "Verifications, disputes, and recent ownership changes for officials." },
      { property: "og:title", content: "Government Dashboard — Swamitva" },
      { property: "og:description", content: "Verify records, approve changes, review disputes." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const pending = parcels.filter((p) => p.status === "pending" || p.status === "review");
  const disputed = parcels.filter((p) => p.status === "disputed" || p.status === "frozen");
  const recent = [...parcels].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated)).slice(0, 8);
  const docsAwaiting = parcels.flatMap((p) =>
    p.documents
      .filter((d) => d.status === "pending")
      .map((d) => ({ parcel: p, doc: d })),
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="border-b bg-muted/20">
        <div className="container-page py-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            Officials portal
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Government Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Verify records, approve ownership changes, review disputes, and
            issue approvals across the registry.
          </p>

          <div className="mt-6 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-4">
            <Metric Icon={ClipboardCheck} label="Pending Verifications" value={stats.pendingVerifications} tone="warning" />
            <Metric Icon={AlertTriangle} label="Disputed Parcels" value={stats.disputed} tone="destructive" />
            <Metric Icon={Activity} label="Recent Ownership Changes" value={recent.length} tone="primary" />
            <Metric Icon={FileSearch} label="Documents Awaiting Review" value={docsAwaiting.length} tone="saffron" />
          </div>
        </div>
      </section>

      <section className="container-page space-y-10 py-10">
        <Panel
          title="Pending verifications"
          Icon={ClipboardCheck}
          empty="No parcels currently pending verification."
        >
          <DashTable parcels={pending} actionLabel="Verify" />
        </Panel>

        <Panel
          title="Disputed parcels"
          Icon={AlertTriangle}
          empty="No active disputes."
        >
          <DashTable parcels={disputed} actionLabel="Review" />
        </Panel>

        <Panel
          title="Documents awaiting review"
          Icon={FileSearch}
          empty="No documents in the review queue."
        >
          <div className="overflow-hidden rounded-xl border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Document</th>
                  <th className="px-4 py-3 font-medium">Parcel</th>
                  <th className="px-4 py-3 font-medium">Uploaded by</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {docsAwaiting.slice(0, 10).map(({ parcel, doc }) => (
                  <tr key={doc.id}>
                    <td className="px-4 py-3">
                      <div className="font-medium">{doc.name}</div>
                      <div className="text-xs text-muted-foreground">{doc.category}</div>
                    </td>
                    <td className="px-4 py-3 font-serif-num text-xs">
                      <Link to="/parcel/$parcelId" params={{ parcelId: parcel.id }} className="hover:text-primary">
                        {parcel.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{doc.uploadedBy}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(doc.date)}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-muted">
                        <ShieldCheck className="h-3 w-3" /> Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Recent ownership changes"
          Icon={Activity}
          empty="No recent changes."
        >
          <DashTable parcels={recent} actionLabel="Open" />
        </Panel>
      </section>

      <SiteFooter />
    </div>
  );
}

function Metric({
  Icon, label, value, tone,
}: {
  Icon: typeof ClipboardCheck;
  label: string;
  value: number;
  tone: "primary" | "warning" | "destructive" | "saffron";
}) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    warning: "bg-warning/15 text-warning",
    destructive: "bg-destructive/10 text-destructive",
    saffron: "bg-saffron/15 text-saffron-foreground",
  } as const;
  return (
    <div className="bg-card p-5">
      <div className={`inline-flex h-8 w-8 items-center justify-center rounded-md ${tones[tone]}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="mt-3 font-serif-num text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function Panel({
  title, Icon, empty, children,
}: {
  title: string;
  Icon: typeof ClipboardCheck;
  empty: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      {children || <div className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">{empty}</div>}
    </div>
  );
}

function DashTable({
  parcels: rows,
  actionLabel,
}: {
  parcels: typeof parcels;
  actionLabel: string;
}) {
  if (rows.length === 0) {
    return <div className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">No parcels.</div>;
  }
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Parcel</th>
            <th className="px-4 py-3 font-medium">Owner</th>
            <th className="px-4 py-3 font-medium">Location</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Updated</th>
            <th className="px-4 py-3 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((p) => {
            const o = ownerMap[p.currentOwnerId];
            return (
              <tr key={p.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <Link
                    to="/parcel/$parcelId"
                    params={{ parcelId: p.id }}
                    className="font-serif-num text-sm hover:text-primary"
                  >
                    {p.id}
                  </Link>
                  <div className="text-xs text-muted-foreground">Plot {p.plotNumber}</div>
                </td>
                <td className="px-4 py-3">{o.name}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {p.village}, {p.district}
                </td>
                <td className="px-4 py-3"><VerificationBadge status={p.status} /></td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(p.lastUpdated)}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    to="/parcel/$parcelId"
                    params={{ parcelId: p.id }}
                    className="inline-flex items-center rounded-md border px-2.5 py-1 text-xs hover:bg-muted"
                  >
                    {actionLabel}
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
