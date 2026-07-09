import { Link, useRouterState } from "@tanstack/react-router";
import { Search, LayoutDashboard, Landmark } from "lucide-react";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navItem = (to: string, label: string, icon?: React.ReactNode) => {
    const active = pathname === to || (to !== "/" && pathname.startsWith(to));
    return (
      <Link
        to={to}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
          active
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Landmark className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">Swamitva</div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Trusted Ownership Infrastructure
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          {navItem("/search", "Search", <Search className="h-3.5 w-3.5" />)}
          {navItem("/dashboard", "Government", <LayoutDashboard className="h-3.5 w-3.5" />)}
          <Link
            to="/search"
            className="ml-2 inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Search Records
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="container-page grid gap-8 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Landmark className="h-4 w-4" />
            </div>
            <span className="font-semibold">Swamitva</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            A trusted ownership infrastructure for real-world assets. Verifiable,
            transparent, and auditable land records — built for modern Indian
            public infrastructure.
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Platform
          </div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/search" className="hover:text-foreground">Search Records</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Government Dashboard</Link></li>
            <li><span className="opacity-60">Ownership Transfer · soon</span></li>
            <li><span className="opacity-60">Digital Escrow · soon</span></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Trust
          </div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Immutable Audit Trail</li>
            <li>Government-grade Verification</li>
            <li>Document Integrity Hashing</li>
            <li>Boundary &amp; Registry Checks</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Swamitva. A prototype of trusted ownership infrastructure.</div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-saffron" />
            Designed for Indian public infrastructure
          </div>
        </div>
      </div>
    </footer>
  );
}
