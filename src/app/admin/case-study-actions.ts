"use server";

import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { caseStudyRawFromForm, validateCaseStudy, type CaseStudyFormState } from "@/lib/case-study-form";
import { checkImage } from "@/lib/image-file";
import { r2Config, r2Delete, r2Put } from "@/lib/r2";
import { slugify } from "@/lib/project-form";
import type { CaseStudyImage } from "@/lib/case-study-types";

export async function saveCaseStudy(_prev: CaseStudyFormState, data: FormData): Promise<CaseStudyFormState> {
  await requireAdmin();

  const idRaw = data.get("id");
  const id = typeof idRaw === "string" && idRaw ? Number.parseInt(idRaw, 10) : null;

  let previousImages: CaseStudyImage[] = [];
  if (id !== null) {
    const [existing] = await db.select({ images: caseStudies.images }).from(caseStudies).where(eq(caseStudies.id, id)).limit(1);
    if (!existing) return { message: "That case study no longer exists." };
    previousImages = existing.images;
  }

  const result = validateCaseStudy(caseStudyRawFromForm(data), { imageBaseUrl: r2Config()?.publicUrl });
  if (!result.ok) {
    return { message: "Fix the errors below and try again.", errors: result.errors, values: result.value };
  }
  const value = result.value;

  try {
    if (id === null) {
      await db.insert(caseStudies).values(value);
    } else {
      await db.update(caseStudies).set({ ...value, updatedAt: new Date() }).where(eq(caseStudies.id, id));
    }
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      return {
        message: "Fix the errors below and try again.",
        errors: { slug: "Another case study already uses that slug." },
        values: value,
      };
    }
    console.error("saveCaseStudy failed", err);
    return { message: "Couldn't save the case study. Check the server logs." };
  }

  // Images taken off the case study are deleted from the bucket after the save succeeds.
  const kept = new Set(value.images.map((i) => i.key));
  await Promise.all(previousImages.filter((i) => !kept.has(i.key)).map((i) => r2Delete(i.key)));

  updateTag("case-studies");
  redirect("/admin/case-studies");
}

export async function deleteCaseStudy(data: FormData) {
  await requireAdmin();
  const id = Number.parseInt(String(data.get("id") ?? ""), 10);
  if (Number.isInteger(id)) {
    const [row] = await db.delete(caseStudies).where(eq(caseStudies.id, id)).returning({ images: caseStudies.images });
    if (row) await Promise.all(row.images.map((i) => r2Delete(i.key)));
    updateTag("case-studies");
  }
  redirect("/admin/case-studies");
}

export type UploadResult =
  | { ok: true; image: Pick<CaseStudyImage, "key" | "url" | "width" | "height"> }
  | { ok: false; message: string };

/** Uploads one image to R2 as soon as it's chosen, so saving the form stays quick. */
export async function uploadCaseStudyImage(data: FormData): Promise<UploadResult> {
  await requireAdmin();
  if (!r2Config()) {
    return { ok: false, message: "Image uploads aren't set up. Add the R2 settings to the environment (see README)." };
  }
  const file = data.get("file");
  if (!(file instanceof File)) return { ok: false, message: "Choose an image file." };

  const bytes = new Uint8Array(await file.arrayBuffer());
  const checked = checkImage(bytes);
  if (!checked.ok) return checked;

  const folder = slugify(String(data.get("slug") ?? "")) || "draft";
  const key = `case-studies/${folder}/${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${checked.info.ext}`;
  try {
    const url = await r2Put(key, bytes, checked.info.type);
    return { ok: true, image: { key, url, width: checked.info.width, height: checked.info.height } };
  } catch (err) {
    console.error("uploadCaseStudyImage failed", err);
    return { ok: false, message: "The upload didn't go through. Check the R2 settings and try again." };
  }
}
