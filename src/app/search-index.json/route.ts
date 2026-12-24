import { getPostSearchIndex } from "@/lib/posts";

/** Exported as a static file; the header search fetches it on first use. */
export const dynamic = "force-static";

export async function GET() {
  return Response.json(await getPostSearchIndex());
}
