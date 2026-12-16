"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import axios from "axios";
import { Briefcase } from "lucide-react";
import { Project } from "@/src/db/schema";
import { ProjectCard } from "../ui/project-card";
import SectionHeading from "../ui/section-heading";
import Button from "../ui/button";
import Container from "../ui/container";
import Modal from "../ui/model";

interface ProjectsClientProps {
  projects: Project[];
  isAdmin: boolean;
}

export default function ProjectsClient({ projects, isAdmin }: ProjectsClientProps) {
  const router = useRouter();
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const refresh = () => startTransition(() => router.refresh());

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setModalMode("edit");
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/api/projects/admin/${id}`);
      toast.success("Project deleted");
      refresh();
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.response?.data?.error : undefined;
      toast.error(message ?? "Could not delete the project. Try again.");
    }
  };

  const cardProps = (project: Project, index: number) => ({
    project,
    index,
    isAdmin,
    onEdit: () => handleEdit(project),
    onDelete: () => handleDelete(project.id),
  });

  return (
    <section id="work" className="relative py-[clamp(52px,8vw,76px)]">
      <Container>
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <SectionHeading
            icon={<Briefcase size={17} strokeWidth={1.8} aria-hidden="true" />}
            accent="Featured"
            title="projects"
            subtitle="Things I built and shipped"
          />
        </motion.div>

        {isAdmin && (
          <div className="-mt-4 mb-8 flex justify-center">
            <Button
              title="+ Add project"
              variant="ghost"
              onClick={() => {
                setSelectedProject(null);
                setModalMode("create");
              }}
            />
          </div>
        )}

        {projects.length === 0 && (
          <p className="text-center text-[13px] text-muted">No projects yet.</p>
        )}

        {featured.length > 0 && (
          <div className="mb-3.5 flex flex-wrap gap-3.5">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} size="large" {...cardProps(project, i)} />
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className="flex flex-wrap gap-3.5">
            {rest.map((project, i) => (
              <ProjectCard key={project.id} size="small" {...cardProps(project, i)} />
            ))}
          </div>
        )}
      </Container>

      {modalMode && (
        <Modal
          mode={modalMode}
          project={selectedProject}
          onClose={() => {
            setModalMode(null);
            setSelectedProject(null);
          }}
          onSuccess={refresh}
        />
      )}
    </section>
  );
}
