"use client";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useForm, Controller, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { createPortal } from "react-dom";
import {
  projectSchema,
  ProjectFormData,
} from "@/lib/validation/validation.projects";
import { Project } from "@/src/db/schema";
import { cn } from "@/lib/utils";
import FormInput from "./input";
import Segmented from "./segmented";
import TagsInput from "./tags-input";
import Button from "./button";

interface ModalProps {
  mode: "create" | "edit";
  project?: Project | null;
  onClose: () => void;
  onSuccess?: () => void;
}

const STATUS = [
  { value: "live", label: "Live" },
  { value: "in_progress", label: "In progress" },
  { value: "archived", label: "Archived" },
] as const;

const TYPE = [
  { value: "client", label: "Client" },
  { value: "personal", label: "Personal" },
] as const;

const DESCRIPTION_MAX = 500;

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4">
        <span className="block text-[13px] font-bold text-tx">{title}</span>
        {hint && (
          <span className="mt-0.5 block text-[11.5px] text-dim">{hint}</span>
        )}
      </legend>
      {children}
    </fieldset>
  );
}

export default function Model({
  mode,
  project,
  onClose,
  onSuccess,
}: ModalProps) {
  const isEdit = mode === "edit";
  const titleId = useId();
  // Closing plays the exit animation first; onClose runs when it ends.
  const [open, setOpen] = useState(true);
  const close = () => setOpen(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues:
      isEdit && project
        ? {
            title: project.title,
            subHeading: project.subHeading ?? "",
            description: project.description,
            tags: project.tags,
            status: project.status,
            type: project.type,
            category: project.category ?? "",
            githubUrl: project.githubUrl ?? "",
            liveUrl: project.liveUrl ?? "",
            featured: project.featured,
            metrics: project.metrics ?? [],
          }
        : {
            title: "",
            subHeading: "",
            description: "",
            tags: [],
            status: "live",
            type: "client",
            category: "",
            githubUrl: "",
            liveUrl: "",
            featured: false,
            metrics: [],
          },
  });

  const metrics = useFieldArray({ control, name: "metrics" });
  const descriptionLength =
    useWatch({ control, name: "description" })?.length ?? 0;

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && !isSubmitting && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isSubmitting]);

  const onSubmit = async (data: ProjectFormData) => {
    try {
      if (isEdit && project) {
        await axios.patch(`/api/projects/admin/${project.id}`, data);
        toast.success("Project updated");
      } else {
        await axios.post("/api/projects/admin", data);
        toast.success("Project added");
      }
      onSuccess?.();
      close();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error ?? "Something went wrong");
      } else {
        toast.error("Unexpected error. Try again.");
      }
    }
  };

  const content = (
    <AnimatePresence onExitComplete={onClose}>
      {open && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-end justify-center bg-bg/70 backdrop-blur-sm sm:items-center sm:p-4 font-jb"
          onClick={(e) =>
            e.target === e.currentTarget && !isSubmitting && close()
          }
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: 32, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{
              y: 24,
              scale: 0.98,
              opacity: 0,
              transition: { duration: 0.18, ease: "easeIn" },
            }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[26px] border border-gedge bg-s1 sm:max-h-[88vh] sm:max-w-[620px] sm:rounded-[26px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-gedge px-5 pt-6 pb-5 sm:px-7">
              <div>
                <h2
                  id={titleId}
                  className="text-[20px] font-bold tracking-[-0.02em] text-tx"
                >
                  {isEdit ? "Edit project" : "Add project"}
                </h2>
                <p className="mt-1 text-[12px] text-muted">
                  {isEdit
                    ? "Changes show on the site right away."
                    : "It will show in the Work section."}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                disabled={isSubmitting}
                aria-label="Close"
                className="-mt-1 -mr-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-tx focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex min-h-0 flex-1 flex-col"
            >
              {/* Scrolling body */}
              <div className="flex flex-col gap-8 overflow-y-auto px-5 py-6 sm:px-7">
                <Section title="Basics">
                  <FormInput
                    label="Title"
                    placeholder="e.g. Neural Flow"
                    autoFocus
                    error={errors.title?.message}
                    {...register("title")}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormInput
                      label="Sub heading"
                      placeholder="e.g. Education platform"
                      error={errors.subHeading?.message}
                      {...register("subHeading")}
                    />
                    <FormInput
                      label="Category"
                      placeholder="e.g. Web app"
                      error={errors.category?.message}
                      {...register("category")}
                    />
                  </div>
                  <div>
                    <FormInput
                      label="Description"
                      textarea
                      placeholder="What it does, who uses it, and what you built."
                      maxLength={DESCRIPTION_MAX}
                      error={errors.description?.message}
                      {...register("description")}
                    />
                    <p className="mt-1 text-right text-[10.5px] text-dim tabular-nums">
                      {descriptionLength}/{DESCRIPTION_MAX}
                    </p>
                  </div>
                  <Controller
                    name="tags"
                    control={control}
                    render={({ field }) => (
                      <TagsInput
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.tags?.message}
                      />
                    )}
                  />
                </Section>

                <Section title="Status">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[3fr_2fr]">
                    <Controller
                      name="status"
                      control={control}
                      render={({ field }) => (
                        <Segmented
                          label="Status"
                          value={field.value}
                          options={[...STATUS]}
                          onChange={field.onChange}
                        />
                      )}
                    />
                    <Controller
                      name="type"
                      control={control}
                      render={({ field }) => (
                        <Segmented
                          label="Type"
                          value={field.value}
                          options={[...TYPE]}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>
                  <Controller
                    name="featured"
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-center justify-between gap-4 rounded-xl border border-gedge bg-soft px-4 py-3">
                        <div>
                          <p className="text-[13px] text-tx">Featured</p>
                          <p className="mt-0.5 text-[11.5px] text-dim">
                            Shows as a big card at the top.
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={field.value}
                          aria-label="Featured"
                          onClick={() => field.onChange(!field.value)}
                          className={cn(
                            "relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                            field.value
                              ? "border-accent/50 bg-accent/30"
                              : "border-gedge bg-chip",
                          )}
                        >
                          <span
                            className={cn(
                              "absolute top-0.5 left-0.5 size-[18px] rounded-full transition-[translate,background-color] duration-200",
                              field.value
                                ? "translate-x-5 bg-tx"
                                : "translate-x-0 bg-muted",
                            )}
                          />
                        </button>
                      </div>
                    )}
                  />
                </Section>

                <Section
                  title="Links"
                  hint="Optional. Leave empty to hide the button."
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormInput
                      label="Live site"
                      type="url"
                      placeholder="https://..."
                      error={errors.liveUrl?.message}
                      {...register("liveUrl")}
                    />
                    <FormInput
                      label="GitHub"
                      type="url"
                      placeholder="https://github.com/..."
                      error={errors.githubUrl?.message}
                      {...register("githubUrl")}
                    />
                  </div>
                </Section>

                <Section
                  title="Metrics"
                  hint="Optional, up to 3. Only real numbers, e.g. Students: 1,200."
                >
                  {metrics.fields.map((field, i) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-[1fr_1fr_auto] items-start gap-2"
                    >
                      <FormInput
                        label="Label"
                        placeholder="Students"
                        error={errors.metrics?.[i]?.label?.message}
                        {...register(`metrics.${i}.label`)}
                      />
                      <FormInput
                        label="Value"
                        placeholder="1,200"
                        error={errors.metrics?.[i]?.value?.message}
                        {...register(`metrics.${i}.value`)}
                      />
                      <button
                        type="button"
                        onClick={() => metrics.remove(i)}
                        aria-label={`Remove metric ${i + 1}`}
                        className="mt-[22px] inline-flex size-10 items-center justify-center rounded-full text-dim transition-colors hover:bg-soft hover:text-tx"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                  {metrics.fields.length < 3 && (
                    <button
                      type="button"
                      onClick={() => metrics.append({ label: "", value: "" })}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-dashed border-gedge text-[12.5px] text-muted transition-colors hover:border-accent hover:text-tx"
                    >
                      <Plus size={15} aria-hidden="true" />
                      Add metric
                    </button>
                  )}
                  {errors.metrics?.message && (
                    <p className="text-[10.5px] text-red-400">
                      {errors.metrics.message}
                    </p>
                  )}
                </Section>
              </div>

              {/* Footer stays visible while the body scrolls */}
              <div className="flex gap-2 border-t border-gedge px-5 py-4 sm:justify-end sm:px-7">
                <Button
                  title="Cancel"
                  variant="ghost"
                  onClick={close}
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none"
                />
                <Button
                  title={
                    isSubmitting
                      ? "Saving..."
                      : isEdit
                        ? "Save changes"
                        : "Add project"
                  }
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none"
                />
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
}
