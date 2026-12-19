import { errorResponse, successResponse } from "@/lib/helper/api-response";
import { requireAdmin } from "@/lib/helper/auth";
import { resumeSchema } from "@/lib/validation/validation.resume";
import { db } from "@/src/db";
import { resume } from "@/src/db/schema";

// Admin uploads a new resume PDF. It replaces the old one.
export async function POST(req: Request) {
  try {
    const { isAdmin } = await requireAdmin();
    if (!isAdmin) return errorResponse("Unauthorized", 401);

    const form = await req.formData().catch(() => null);
    const parsed = resumeSchema.safeParse({ file: form?.get("file") });
    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid file", 422);
    }

    const { file } = parsed.data;
    const data = Buffer.from(await file.arrayBuffer());
    // The type header can be faked, so also check the PDF signature.
    if (data.subarray(0, 5).toString("latin1") !== "%PDF-") {
      return errorResponse("This file is not a real PDF.", 422);
    }

    const row = { fileName: file.name, size: data.length, data, updatedAt: new Date() };
    const [saved] = await db
      .insert(resume)
      .values({ id: "current", ...row })
      .onConflictDoUpdate({ target: resume.id, set: row })
      .returning({ fileName: resume.fileName, size: resume.size, updatedAt: resume.updatedAt });

    return successResponse(saved, 201);
  } catch (error) {
    console.error("POST /api/resume error: ", error);
    return errorResponse("Internal server error", 500);
  }
}
