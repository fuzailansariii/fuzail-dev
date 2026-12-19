"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import ConfirmDialog from "./confirm-dialog";
import TechLogo, { hasLogo } from "./tech-logo";
import { Project } from "@/src/db/schema";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  // "large" for featured projects (url bar, type and metrics), "small" for the rest.
  size: "large" | "small";
  index?: number;
  isAdmin?: boolean;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
}

const STATUS = {
  live: { label: "live", dot: "bg-gr", text: "text-gr" },
  in_progress: { label: "in progress", dot: "bg-t3", text: "text-dim" },
  archived: { label: "archived", dot: "bg-t4", text: "text-dim" },
};

const adminPill =
  "glass rounded-full px-3 py-1.5 text-[11px] transition-colors hover:border-accent";

const host = (url: string | null) => {
  if (!url) return null;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return null;
  }
};

// Short label for tags without a logo: "ImageKit" -> "IK", "Dodo Payments" -> "DP".
const initials = (tag: string) =>
  (tag.match(/[A-Z]|\b[a-z]/g) ?? [tag[0]]).slice(0, 2).join("").toUpperCase();

const AdminActions = ({
  onEdit,
  onDeleteRequest,
}: {
  onEdit?: () => void;
  onDeleteRequest: () => void;
}) => (
  // Always visible on phones, shown on hover or focus on desktop.
  <div className="absolute right-4 bottom-4 z-10 flex gap-1.5 opacity-100 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
    <button
      type="button"
      onClick={onEdit}
      className={cn(adminPill, "text-muted hover:text-accent")}
    >
      edit
    </button>
    <button
      type="button"
      onClick={onDeleteRequest}
      className={cn(adminPill, "text-red-400 hover:border-red-400")}
    >
      delete
    </button>
  </div>
);

// Mini browser window: dots and the site's address on top, the project below.
export function ProjectCard({
  project,
  size,
  index = 0,
  isAdmin,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const large = size === "large";
  const status = STATUS[project.status];
  const address = host(project.liveUrl);

  const handleConfirmDelete = async () => {
    setDeleting(true);
    await onDelete?.();
    setDeleting(false);
    setConfirmOpen(false);
  };

  return (
    <motion.article
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.06,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={cn(
        "glass group relative flex min-w-0 grow flex-col overflow-hidden rounded-[18px] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-accent",
        large ? "basis-[420px]" : "basis-[280px]",
      )}
    >
      <div className="flex items-center gap-3 border-b border-gedge bg-soft px-4 py-2.5 text-[11px]">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <i className="size-2.5 rounded-full bg-b2" />
          <i className="size-2.5 rounded-full bg-b2" />
          <i className="size-2.5 rounded-full bg-b2" />
        </span>
        {/* Featured cards get a full url bar, small cards just the address. */}
        <span
          className={cn(
            "flex min-w-0 flex-1 items-center gap-1.5 text-dim",
            large && "rounded-full border border-gedge bg-bg/40 px-3 py-1",
          )}
        >
          {address && large && (
            <Lock size={10} aria-hidden="true" className="shrink-0" />
          )}
          <span className="truncate">{address ?? "not deployed"}</span>
        </span>
        <span className={cn("flex shrink-0 items-center gap-1.5", status.text)}>
          <span className={cn("size-1.5 rounded-full", status.dot)} />
          {status.label}
        </span>
      </div>

      <div
        className={cn(
          "relative flex flex-1 flex-col gap-4",
          large ? "p-6" : "p-5",
          isAdmin && "pb-16",
        )}
      >
        <div>
          {project.subHeading && (
            <p className="mb-1.5 text-[10.5px] text-dim">
              {project.subHeading}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              className={cn(
                "font-bold text-tx",
                large ? "text-[18px]" : "text-[15px]",
              )}
            >
              {project.title}
            </h3>
            {large && (
              <span className="rounded-full border border-chip px-2.5 py-1 text-[10.5px] tracking-[0.06em] text-muted uppercase">
                {project.type}
              </span>
            )}
          </div>
        </div>

        <p
          className={cn(
            "leading-[1.8] text-muted",
            large ? "text-[13px]" : "text-[12.5px]",
          )}
        >
          {project.description}
        </p>

        {large && project.metrics.length > 0 && (
          <dl className="flex flex-wrap gap-x-7 gap-y-3">
            {project.metrics.map(({ label, value }) => (
              <div key={label}>
                <dt className="mb-1 text-[10.5px] text-dim">{label}</dt>
                <dd className="text-[18px] font-bold text-tx">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {project.tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              // Same square tile for every tag, name in a tooltip on hover or focus.
              <li
                key={tag}
                tabIndex={0}
                className="group/tag relative grid size-8 place-items-center rounded-lg border border-gedge bg-soft transition-[scale,border-color] duration-200 outline-none hover:scale-110 hover:border-accent focus-visible:scale-110 focus-visible:border-accent"
              >
                {hasLogo(tag) ? (
                  <TechLogo tag={tag} size={15} />
                ) : (
                  <span aria-hidden="true" className="text-[10px] font-bold text-muted">
                    {initials(tag)}
                  </span>
                )}
                <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 rounded-md border border-gedge bg-s1 px-2 py-1 text-[10.5px] whitespace-nowrap text-tx opacity-0 transition-opacity group-hover/tag:opacity-100 group-focus-visible/tag:opacity-100">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        )}

        {isAdmin && (
          <AdminActions
            onEdit={onEdit}
            onDeleteRequest={() => setConfirmOpen(true)}
          />
        )}
      </div>

      {/* Footer with the links, right aligned. */}
      {(project.liveUrl || project.githubUrl) && (
        <div className="flex items-center justify-end gap-3 border-t border-gedge px-5 py-3 text-[12px]">
          <span className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-tx transition-colors hover:text-accent"
              >
                open <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
              >
                <SiGithub size={12} title="" aria-hidden="true" /> source
              </a>
            )}
          </span>
        </div>
      )}

      {confirmOpen && (
        <ConfirmDialog
          title="Delete project?"
          description={`"${project.title}" will be deleted. This cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmOpen(false)}
          loading={deleting}
        />
      )}
    </motion.article>
  );
}
