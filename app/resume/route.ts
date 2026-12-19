import { db } from "@/src/db";
import { resume } from "@/src/db/schema";
import { eq } from "drizzle-orm";

const FALLBACK = "/Fuzail-Ansari.pdf";

// Serves the latest uploaded resume. Before the first upload, uses the PDF in public/.
export async function GET(req: Request) {
  try {
    const [row] = await db.select().from(resume).where(eq(resume.id, "current"));
    if (!row) return Response.redirect(new URL(FALLBACK, req.url), 307);

    const etag = `"${row.updatedAt.getTime()}"`;
    const headers = {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Fuzail-Ansari-Resume.pdf"',
      "Cache-Control": "public, max-age=0, must-revalidate",
      ETag: etag,
    };
    if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });

    return new Response(new Uint8Array(row.data), { headers });
  } catch (error) {
    console.error("GET /resume error: ", error);
    return Response.redirect(new URL(FALLBACK, req.url), 307);
  }
}
