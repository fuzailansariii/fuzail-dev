import { z } from "zod";

// Empty string is allowed so the form can leave a link blank. The API stores it as null.
const optionalUrl = z.union([z.url("Invalid URL"), z.literal("")]).optional();

export const metricSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(20, "Label too long"),
  value: z.string().trim().min(1, "Value is required").max(14, "Value too long"),
});

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(100, "Title too long"),
  subHeading: z
    .string()
    .min(1, "Sub Heading is required")
    .max(50, "Sub Heading is too long."),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(500, "Description too long"),
  tags: z
    .array(z.string().trim())
    .min(1, "At least one tag required")
    .max(10, "Too many tags"),
  status: z.enum(["live", "in_progress", "archived"]),
  type: z.enum(["client", "personal"]),
  category: z
    .string()
    .min(1, "Category is required")
    .max(50, "Category is too long"),
  githubUrl: optionalUrl,
  liveUrl: optionalUrl,
  featured: z.boolean(),
  metrics: z.array(metricSchema).max(3, "Up to 3 metrics"),
});

export const updateProjectSchema = projectSchema.partial();
export type UpdateProjectSchema = z.infer<typeof updateProjectSchema>;

export type ProjectFormData = z.output<typeof projectSchema>;

// Blank links become null in the database.
export function toProjectRow<T extends { githubUrl?: string; liveUrl?: string }>(data: T) {
  return {
    ...data,
    ...("githubUrl" in data && { githubUrl: data.githubUrl || null }),
    ...("liveUrl" in data && { liveUrl: data.liveUrl || null }),
  };
}
