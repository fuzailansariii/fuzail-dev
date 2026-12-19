import { errorResponse, successResponse } from "@/lib/helper/api-response";
import { requireAdmin } from "@/lib/helper/auth";
import { validateRequest } from "@/lib/helper/validate";
import { toProjectRow, updateProjectSchema } from "@/lib/validation/validation.projects";
import { db } from "@/src/db";
import { project } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextRequest } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { isAdmin } = await requireAdmin();
    if (!isAdmin) return errorResponse("Unauthorized", 401);

    const { id } = await params;
    const { data, error } = await validateRequest(req, updateProjectSchema);
    if (error || !data) return errorResponse("Invalid Inputs", 422);

    const [updated] = await db
      .update(project)
      .set({ ...toProjectRow(data), updatedAt: new Date() })
      .where(eq(project.id, id))
      .returning();

    if (!updated) return errorResponse("Project Not Found", 404);

    revalidatePath("/");
    return successResponse(updated);
  } catch (error) {
    console.error("PATCH /api/projects/admin/[id] error:", error);
    return errorResponse("Internal server error", 500);
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { isAdmin } = await requireAdmin();
    if (!isAdmin) return errorResponse("Unauthorized", 401);

    const { id } = await params;
    const [deleted] = await db.delete(project).where(eq(project.id, id)).returning();
    if (!deleted) return errorResponse("Project Not Found", 404);

    revalidatePath("/");
    return successResponse({ message: "Project Deleted Successfully" });
  } catch (error) {
    console.error("DELETE /api/projects/admin/[id] error:", error);
    return errorResponse("Internal server error", 500);
  }
}
