import { z } from "zod";

// Hosting caps request bodies near 4.5 MB, so stay under it.
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;

export const resumeSchema = z.object({
  file: z
    .file({ error: "Choose a PDF file." })
    .mime("application/pdf", { error: "Only PDF files are allowed." })
    .max(RESUME_MAX_BYTES, { error: "The PDF must be 4 MB or smaller." }),
});
