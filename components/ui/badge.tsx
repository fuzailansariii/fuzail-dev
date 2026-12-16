import { cn } from "@/lib/utils";

type ProjectStatus = "live" | "in_progress" | "archived";
type ProjectType = "client" | "personal";

interface BadgeProps {
  status: ProjectStatus;
  type?: ProjectType;
}

const STATUS = {
  live: { label: "live", className: "bg-accent text-ink" },
  in_progress: { label: "in progress", className: "border border-chip text-muted" },
  archived: { label: "archived", className: "border border-chip text-dim" },
};

const pill = "rounded-full px-2.5 py-1 text-[10.5px] uppercase tracking-[0.06em] whitespace-nowrap";

// Status pill, plus the client/personal pill when a type is passed.
export default function Badge({ status, type }: BadgeProps) {
  return (
    <span className="flex shrink-0 flex-wrap gap-1.5">
      <span className={cn(pill, STATUS[status].className)}>{STATUS[status].label}</span>
      {type && <span className={cn(pill, "border border-chip text-muted")}>{type}</span>}
    </span>
  );
}
