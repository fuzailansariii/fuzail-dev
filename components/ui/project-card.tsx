"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Badge from "./badge";
import ConfirmDialog from "./confirm-dialog";
import { Project } from "@/src/db/schema";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  // "large" for featured projects (shows type and metrics), "small" for the rest.
  size: "large" | "small";
  index?: number;
  isAdmin?: boolean;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
}

const adminPill =
  "glass rounded-full px-3 py-1.5 text-[11px] transition-colors hover:border-accent";

const AdminActions = ({
  onEdit,
  onDeleteRequest,
}: {
  onEdit?: () => void;
  onDeleteRequest: () => void;
}) => (
  // Always visible on phones, shown on hover or focus on desktop.
  <div className="absolute right-4 bottom-4 z-10 flex gap-1.5 opacity-100 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
    <button type="button" onClick={onEdit} className={cn(adminPill, "text-muted hover:text-accent")}>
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

const ProjectLinks = ({ liveUrl, githubUrl }: Pick<Project, "liveUrl" | "githubUrl">) => {
  if (!liveUrl && !githubUrl) return null;
  return (
    <p className="flex gap-4 text-[12.5px]">
      {liveUrl && (
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-tx transition-colors hover:text-accent">
          live ↗
        </a>
      )}
      {githubUrl && (
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-accent">
          source ↗
        </a>
      )}
    </p>
  );
};

export function ProjectCard({ project, size, index = 0, isAdmin, onEdit, onDelete }: ProjectCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const large = size === "large";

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
      transition={{ duration: 0.6, delay: (index % 3) * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "glass group relative min-w-0 grow rounded-[18px] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-accent",
        large ? "basis-[420px] p-[clamp(20px,3vw,26px)]" : "basis-[280px] p-6",
        isAdmin && "pb-16",
      )}
    >
      {project.subHeading && (
        <p className="mb-2 text-[10.5px] tracking-[0.04em] text-dim">{project.subHeading}</p>
      )}

      <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
        <h3 className={cn("font-bold text-tx", large ? "text-[18px]" : "text-[15px]")}>
          {project.title}
        </h3>
        <Badge status={project.status} type={large ? project.type : undefined} />
      </div>

      <p className={cn("mb-4 leading-[1.8] text-muted", large ? "text-[13px]" : "text-[12.5px]")}>
        {project.description}
      </p>

      {large && project.metrics.length > 0 && (
        <dl className="mb-4 flex flex-wrap gap-x-7 gap-y-3.5">
          {project.metrics.map(({ label, value }) => (
            <div key={label}>
              <dt className="mb-1 text-[10.5px] text-dim">{label}</dt>
              <dd className="text-[18px] font-bold text-tx">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.tags.length > 0 && (
        <p className="mb-4 text-[11.5px] leading-[1.9] wrap-break-word text-dim">
          {project.tags.map((tag) => tag.toLowerCase()).join(" · ")}
        </p>
      )}

      <ProjectLinks liveUrl={project.liveUrl} githubUrl={project.githubUrl} />

      {isAdmin && <AdminActions onEdit={onEdit} onDeleteRequest={() => setConfirmOpen(true)} />}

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
