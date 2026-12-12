"use client";

import { useRef, useState, useTransition } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadCaseStudyImage } from "@/app/admin/case-study-actions";
import type { CaseStudyImage } from "@/lib/case-study-types";
import { buttonGhost, errorText, field, hint, label } from "./styles";

/**
 * Screenshots for a case study. Each file uploads to R2 as soon as it's chosen; the form then
 * saves the image's address, size, alt text and caption. Alt text is required.
 */
export function ImagesEditor({
  initial,
  slug,
  errors,
  enabled,
}: {
  initial: CaseStudyImage[];
  slug: () => string;
  errors: Record<string, string>;
  enabled: boolean;
}) {
  const [images, setImages] = useState(initial);
  const [uploadError, setUploadError] = useState("");
  const [status, setStatus] = useState("");
  const [pending, startTransition] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const update = (key: string, patch: Partial<CaseStudyImage>) =>
    setImages((list) => list.map((img) => (img.key === key ? { ...img, ...patch } : img)));

  const onFile = (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    setStatus("Uploading…");
    const data = new FormData();
    data.set("file", file);
    data.set("slug", slug());
    startTransition(async () => {
      const result = await uploadCaseStudyImage(data);
      if (fileRef.current) fileRef.current.value = "";
      if (!result.ok) {
        setUploadError(result.message);
        setStatus("");
        return;
      }
      setImages((list) => [...list, { ...result.image, alt: "", caption: "" }]);
      setStatus("Image uploaded. Add its alt text.");
      // Move to the new image's alt text, which is required.
      requestAnimationFrame(() => {
        const alts = listRef.current?.querySelectorAll<HTMLElement>("[data-alt]");
        alts?.[alts.length - 1]?.focus();
      });
    });
  };

  return (
    <fieldset className="rounded-2xl border border-line p-5 sm:p-6">
      <legend className="px-2 text-[1.1rem] font-semibold text-ink">Screenshots</legend>
      <p className={`${hint} mt-0`}>
        PNG, JPEG or WebP, up to 4 MB each. They show under the before-and-after code. Removed images are deleted when
        you save.
      </p>
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <p className="sr-only" role="status">
        {status}
      </p>

      {images.length > 0 && (
        <ol ref={listRef} className="mt-4 space-y-5">
          {images.map((img, i) => {
            const altId = `image-${i}-alt`;
            const capId = `image-${i}-caption`;
            const altErr = errors[`images.${i}.alt`];
            const keyErr = errors[`images.${i}.key`];
            return (
              <li key={img.key} className="grid gap-4 rounded-xl border border-line bg-surface p-4 sm:grid-cols-[10rem_1fr]">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of an uploaded file */}
                <img src={img.url} alt="" width={img.width} height={img.height} className="h-auto w-full rounded-lg border border-line" />
                <div className="space-y-4">
                  <div>
                    <label htmlFor={altId} className={label}>
                      Image {i + 1}: alt text
                    </label>
                    <input
                      id={altId}
                      data-alt=""
                      value={img.alt}
                      onChange={(e) => update(img.key, { alt: e.target.value })}
                      aria-invalid={altErr ? true : undefined}
                      aria-describedby={`${altId}-hint${altErr ? ` ${altId}-error` : ""}`}
                      className={field}
                    />
                    <p id={`${altId}-hint`} className={hint}>
                      What the screenshot shows, for people who can&apos;t see it.
                    </p>
                    {altErr && (
                      <p id={`${altId}-error`} className={errorText}>
                        {altErr}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={capId} className={label}>
                      Image {i + 1}: caption (optional)
                    </label>
                    <input id={capId} value={img.caption} onChange={(e) => update(img.key, { caption: e.target.value })} className={field} />
                  </div>
                  {keyErr && <p className={errorText}>{keyErr}</p>}
                  <button
                    type="button"
                    onClick={() => {
                      setImages((list) => list.filter((x) => x.key !== img.key));
                      setStatus(`Image ${i + 1} removed.`);
                    }}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-[0.9rem] text-fail hover:bg-fail-wash"
                  >
                    <Trash2 size={16} aria-hidden /> Remove image {i + 1}
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {enabled ? (
        <div className="mt-4">
          <label className={`${buttonGhost} inline-flex cursor-pointer items-center gap-2 file-trigger`}>
            {pending ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <ImagePlus size={16} aria-hidden />}
            {pending ? "Uploading…" : "Add a screenshot"}
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              disabled={pending}
              onChange={(e) => onFile(e.target.files?.[0])}
              className="sr-only"
            />
          </label>
          {uploadError && <p className={errorText}>{uploadError}</p>}
        </div>
      ) : (
        <p className={`${hint} mt-4`}>
          Uploads are off until the R2 settings are added to the environment. Everything else on this page still saves.
        </p>
      )}
    </fieldset>
  );
}
