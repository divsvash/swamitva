import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { VerificationBadge } from "@/components/verification-badge";
import {
  parcels,
  ownerMap,
  districts,
  formatArea,
  formatDate,
  type VerificationStatus,
} from "@/data/parcels";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search Land Records — Swamitva" },
      { name: "description", content: "Search verified land parcels by district, tehsil, village, plot, owner, or parcel ID." },
      { property: "og:title", content: "Search Land Records — Swamitva" },
      { property: "og:description", content: "Search verified land parcels across Uttar Pradesh." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const [district, setDistrict] = useState<string>("");
  const [status, setStatus] = useState<VerificationStatus | "">("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return parcels.filter((p) => {
      if (district && p.district !== district) return false;
      if (status && p.status !== status) return false;
      if (!query) return true;
      const owner = ownerMap[p.currentOwnerId];
      return (
        p.id.toLowerCase().includes(query) ||
        p.plotNumber.toLowerCase().includes(query) ||
        p.khasra.toLowerCase().includes(query) ||
        p.village.toLowerCase().includes(query) ||
        p.tehsil.toLowerCase().includes(query) ||
        p.district.toLowerCase().includes(query) ||
        owner.name.toLowerCase().includes(query)
      );
    });
  }, [q, district, status]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="border-b bg-muted/20">
        <div className="container-page py-10">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            Land records
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Search verified parcels
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Search by parcel ID, plot number, owner name, village, tehsil, or district.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px_220px]">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try ‘Lucknow’, ‘Ram Kumar’, ‘SWAM-UP-0007’…"
                className="h-11 w-full rounded-md border bg-card pl-9 pr-3 text-sm outline-none ring-0 transition-shadow focus:border-primary focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-primary)_18%,transparent)]"
              />
            </div>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="h-11 rounded-md border bg-card px-3 text-sm"
            >
              <option value="">All districts</option>
              {districts.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as VerificationStatus | "")}
              className="h-11 rounded-md border bg-card px-3 text-sm"
            >
              <option value="">Any status</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending Verification</option>
              <option value="review">Under Review</option>
              <option value="disputed">Disputed</option>
              <option value="frozen">Frozen by Court</option>
            </select>
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <span className="font-serif-num text-foreground">{rows.length}</span>{" "}
            of {parcels.length} parcels
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Sorted by last updated
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Parcel</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Area</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows
                .slice()
                .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
                .map((p) => {
                  const owner = ownerMap[p.currentOwnerId];
                  return (
                    <tr key={p.id} className="hover:bg-muted/40">
                      <td className="px-4 py-3">
                        <Link
                          to="/parcel/$parcelId"
                          params={{ parcelId: p.id }}
                          className="block"
                        >
                          <div className="font-serif-num text-sm text-foreground">{p.id}</div>
                          <div className="text-xs text-muted-foreground">
                            Plot {p.plotNumber} · Khasra {p.khasra}
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{owner.name}</div>
                        <div className="text-xs text-muted-foreground">
                          S/o {owner.fatherName}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>{p.village}</div>
                        <div className="text-xs text-muted-foreground">
                          {p.tehsil}, {p.district}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-serif-num">{formatArea(p.areaSqM)}</td>
                      <td className="px-4 py-3"><VerificationBadge status={p.status} /></td>
                      <td className="px-4 py-3 text-muted-foreground">{formatDate(p.lastUpdated)}</td>
                    </tr>
                  );
                })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-16 text-center text-muted-foreground">
                    No parcels match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
