import type { VerificationStatus } from "@/data/parcels";
import { statusLabel } from "@/data/parcels";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Snowflake,
  Search as SearchIcon,
} from "lucide-react";

const styles: Record<
  VerificationStatus,
  { bg: string; text: string; ring: string; Icon: typeof CheckCircle2 }
> = {
  verified: {
    bg: "bg-success/10",
    text: "text-success",
    ring: "ring-success/30",
    Icon: CheckCircle2,
  },
  pending: {
    bg: "bg-warning/15",
    text: "text-warning",
    ring: "ring-warning/30",
    Icon: Clock,
  },
  disputed: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    ring: "ring-destructive/30",
    Icon: AlertTriangle,
  },
  frozen: {
    bg: "bg-primary/10",
    text: "text-primary",
    ring: "ring-primary/30",
    Icon: Snowflake,
  },
  review: {
    bg: "bg-saffron/15",
    text: "text-saffron-foreground",
    ring: "ring-saffron/40",
    Icon: SearchIcon,
  },
};

export function VerificationBadge({
  status,
  size = "sm",
}: {
  status: VerificationStatus;
  size?: "sm" | "lg";
}) {
  const s = styles[status];
  const Icon = s.Icon;
  if (size === "lg") {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 ${s.bg} ${s.text} ${s.ring}`}
      >
        <Icon className="h-4 w-4" />
        {statusLabel(status)}
      </div>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${s.bg} ${s.text} ${s.ring}`}
    >
      <Icon className="h-3 w-3" />
      {statusLabel(status)}
    </span>
  );
}
