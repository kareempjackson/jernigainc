import { presign, publicUrlOf } from "@/lib/r2";
import { projectId } from "@/sanity/env";

/** Largest film accepted: R2 takes up to 5 GB in a single upload. */
const MAX_BYTES = 5 * 1024 ** 3;

/**
 * Whether the request comes from someone signed in to this Sanity project.
 * The Studio sends its own session token; Sanity is asked who it belongs to.
 */
async function isEditor(request: Request) {
  const auth = request.headers.get("authorization") ?? "";
  if (!/^Bearer \S+$/.test(auth)) return false;
  try {
    const response = await fetch(
      `https://${projectId}.api.sanity.io/v2021-06-07/users/me`,
      { headers: { authorization: auth }, cache: "no-store" },
    );
    if (!response.ok) return false;
    const user = (await response.json()) as { id?: string };
    return Boolean(user.id);
  } catch {
    return false;
  }
}

/**
 * Called by the film field in the Studio before an upload. Returns a link the
 * browser can send the file straight to R2 with (valid for 15 minutes), and
 * the public address the film will then have. The file itself never passes
 * through this site, so its size is not limited by the host.
 */
export async function POST(request: Request) {
  if (!(await isEditor(request))) {
    return Response.json(
      { error: "Sign in to the Studio to upload." },
      { status: 401 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    type?: unknown;
    size?: unknown;
  } | null;
  const name = typeof body?.name === "string" ? body.name : "";
  const type = typeof body?.type === "string" ? body.type : "";
  const size = typeof body?.size === "number" ? body.size : 0;

  if (!name || !type.startsWith("video/")) {
    return Response.json(
      { error: "Choose a video file (for example an .mp4)." },
      { status: 400 },
    );
  }
  if (size > MAX_BYTES) {
    return Response.json(
      { error: "That file is over 5 GB. Export a smaller version." },
      { status: 400 },
    );
  }

  // films/20261129T101500-inside-a-workshop.mp4
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}Z/g, "");
  const safe = name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(-80);
  const key = `films/${stamp}-${safe || "film"}`;

  try {
    return Response.json({
      uploadUrl: presign({ method: "PUT", key }),
      publicUrl: publicUrlOf(key),
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Film storage is not set up on the server." },
      { status: 500 },
    );
  }
}
