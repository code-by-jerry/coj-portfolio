const IMAGEKIT_UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

type AuthPayload = {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
  error?: string;
};

type UploadPayload = {
  url?: string;
  fileId?: string;
  message?: string;
};

export type UploadedCoverImage = {
  url: string;
  fileId: string;
};

function buildSafeFileName(file: File, slug?: string): string {
  const extFromName = file.name.split(".").pop()?.toLowerCase() ?? "";
  const extFromMime = file.type.split("/").pop()?.toLowerCase() ?? "webp";
  const ext = /^[a-z0-9]{2,5}$/.test(extFromName) ? extFromName : extFromMime;
  const base = (slug || file.name.replace(/\.[^.]+$/, "") || "blog-cover")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "blog-cover"}.${ext}`;
}

/**
 * Validates an image file, fetches short-lived HMAC auth from our Vercel route,
 * and uploads directly from the browser to ImageKit's CDN.
 */
export async function uploadBlogCoverImage(
  file: File,
  idToken: string,
  slug?: string,
): Promise<UploadedCoverImage> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Please select a JPG, PNG, WebP, AVIF, or GIF image.");
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image must be smaller than 10 MB.");
  }

  const authResponse = await fetch("/api/admin/imagekit-auth", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    cache: "no-store",
  });

  const authData = (await authResponse.json()) as AuthPayload;
  if (!authResponse.ok || !authData.signature || !authData.publicKey) {
    throw new Error(authData.error || "Could not authorize ImageKit upload.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("fileName", buildSafeFileName(file, slug));
  formData.append("folder", "/blog");
  formData.append("useUniqueFileName", "true");
  formData.append("publicKey", authData.publicKey);
  formData.append("signature", authData.signature);
  formData.append("expire", String(authData.expire));
  formData.append("token", authData.token);

  const uploadResponse = await fetch(IMAGEKIT_UPLOAD_URL, {
    method: "POST",
    body: formData,
  });

  const uploadData = (await uploadResponse.json()) as UploadPayload;
  if (!uploadResponse.ok || !uploadData.url || !uploadData.fileId) {
    throw new Error(
      uploadData.message || "ImageKit rejected the upload. Check your keys and try again.",
    );
  }

  return {
    url: uploadData.url,
    fileId: uploadData.fileId,
  };
}

/** Best-effort removal of a replaced or deleted ImageKit file via our authenticated API route. */
export async function deleteImageKitFile(
  fileId: string,
  idToken: string,
): Promise<void> {
  if (!fileId) return;
  try {
    await fetch("/api/admin/imagekit-file", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ fileId }),
    });
  } catch {
    // Non-blocking cleanup: post save/delete should not fail if file cleanup errors.
  }
}
