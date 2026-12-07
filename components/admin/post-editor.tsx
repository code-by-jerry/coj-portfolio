"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { MarkdownContent } from "@/components/markdown-content";
import { site } from "@/content/site";
import {
  createPost,
  deletePost,
  updatePost,
} from "@/lib/blog-client";
import {
  BLOG_CATEGORIES,
  type BlogPost,
  estimateReadingTime,
  slugify,
} from "@/lib/blog-types";
import { waitForAuthUser } from "@/lib/firebase";
import {
  deleteImageKitFile,
  uploadBlogCoverImage,
} from "@/lib/imagekit-client";

type PostEditorProps = {
  initialPost?: BlogPost;
};

export function PostEditor({ initialPost }: PostEditorProps) {
  const router = useRouter();
  const isEditing = Boolean(initialPost);

  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialPost));
  const [category, setCategory] = useState<string>(
    initialPost?.category ?? BLOG_CATEGORIES[0],
  );
  const [tagsText, setTagsText] = useState(
    initialPost?.tags.join(", ") ?? "",
  );
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [content, setContent] = useState(initialPost?.content ?? "");
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage ?? "");
  const [coverImageFileId, setCoverImageFileId] = useState(
    initialPost?.coverImageFileId ?? "",
  );
  const [savedCoverFileId, setSavedCoverFileId] = useState(
    initialPost?.coverImageFileId ?? "",
  );
  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverDragActive, setCoverDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initialPost?.seoDescription ?? "",
  );
  const [published, setPublished] = useState(initialPost?.published ?? false);

  const [tab, setTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const readingTime = estimateReadingTime(content);
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const resolvedSeoTitle = seoTitle.trim() || title.trim() || "Untitled article";
  const resolvedSeoDesc =
    seoDescription.trim() ||
    excerpt.trim() ||
    "Add an excerpt or meta description for search snippets.";
  const resolvedSlug = slugify(slug || title) || "article-slug";

  function handleTitleChange(nextTitle: string) {
    setTitle(nextTitle);
    if (!slugTouched) {
      setSlug(slugify(nextTitle));
    }
  }

  async function handleCoverFile(file: File | null | undefined) {
    if (!file || uploadingCover) return;

    setUploadingCover(true);
    setStatusMessage(null);

    try {
      const user = await waitForAuthUser();
      if (!user) {
        router.replace("/admin/login?expired=1");
        return;
      }

      const idToken = await user.getIdToken();
      const uploaded = await uploadBlogCoverImage(
        file,
        idToken,
        slugify(slug || title),
      );

      // Remove a previously uploaded (unsaved) cover from this editing session
      // so each blog keeps only one image in ImageKit.
      if (coverImageFileId && coverImageFileId !== savedCoverFileId) {
        void deleteImageKitFile(coverImageFileId, idToken);
      }

      setCoverImage(uploaded.url);
      setCoverImageFileId(uploaded.fileId);
      setStatusMessage({
        type: "success",
        text: "Cover image uploaded to ImageKit. Save or publish the post to apply.",
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not upload image to ImageKit.",
      });
    } finally {
      setUploadingCover(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  async function handleRemoveCover() {
    if (uploadingCover) return;

    if (coverImageFileId && coverImageFileId !== savedCoverFileId) {
      const user = await waitForAuthUser();
      if (user) {
        const idToken = await user.getIdToken();
        void deleteImageKitFile(coverImageFileId, idToken);
      }
    }

    setCoverImage("");
    setCoverImageFileId("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function save(publishOverride?: boolean) {
    if (saving || uploadingCover) return;

    const cleanTitle = title.trim();
    const cleanExcerpt = excerpt.trim();
    const cleanContent = content.trim();

    if (!cleanTitle) {
      setStatusMessage({ type: "error", text: "Please add a post title." });
      return;
    }
    if (!cleanExcerpt) {
      setStatusMessage({
        type: "error",
        text: "Please add a short excerpt for the blog index and SEO fallback.",
      });
      return;
    }
    if (!cleanContent) {
      setStatusMessage({ type: "error", text: "Please write the article body." });
      return;
    }

    const nextPublished =
      typeof publishOverride === "boolean" ? publishOverride : published;

    setSaving(true);
    setStatusMessage(null);

    try {
      const user = await waitForAuthUser();
      if (!user) {
        router.replace("/admin/login?expired=1");
        return;
      }

      const idToken = await user.getIdToken();
      const tags = tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        title: cleanTitle,
        slug: slugify(slug || cleanTitle),
        excerpt: cleanExcerpt,
        content: cleanContent,
        category,
        tags,
        coverImage: coverImage.trim(),
        coverImageFileId: coverImageFileId.trim(),
        seoTitle: seoTitle.trim(),
        seoDescription: seoDescription.trim(),
        published: nextPublished,
      };

      if (initialPost) {
        await updatePost(initialPost.id, payload, initialPost.publishedAt);
        if (savedCoverFileId && savedCoverFileId !== payload.coverImageFileId) {
          void deleteImageKitFile(savedCoverFileId, idToken);
        }
        setSavedCoverFileId(payload.coverImageFileId);
        setPublished(nextPublished);
        setSlug(payload.slug);
        setStatusMessage({
          type: "success",
          text: nextPublished ? "Updated and published." : "Draft saved.",
        });
        router.refresh();
      } else {
        const newId = await createPost(payload, user.email || site.email);
        setSavedCoverFileId(payload.coverImageFileId);
        router.replace(`/admin/blog/${newId}`);
        router.refresh();
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Could not save post. Check Firestore rules and try again.";
      setStatusMessage({ type: "error", text: msg });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initialPost || deleting) return;
    setDeleting(true);
    setStatusMessage(null);

    try {
      const user = await waitForAuthUser();
      if (!user) {
        router.replace("/admin/login?expired=1");
        return;
      }
      const idToken = await user.getIdToken();
      await deletePost(initialPost.id);
      const filesToDelete = new Set(
        [savedCoverFileId, coverImageFileId].filter(Boolean),
      );
      for (const fileId of filesToDelete) {
        void deleteImageKitFile(fileId, idToken);
      }
      router.replace("/admin/blog");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Could not delete post.";
      setStatusMessage({ type: "error", text: msg });
      setDeleting(false);
    }
  }

  return (
    <form
      className="admin-editor"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
      aria-busy={saving}
    >
      <div className="admin-page-head">
        <div>
          <Link className="text-link admin-back-inline" href="/admin/blog">
            <span aria-hidden="true">←</span> Back to posts
          </Link>
          <h1 className="admin-page-title">
            {isEditing ? "Edit article" : "New article"}
          </h1>
        </div>

        <div className="admin-editor__actions">
          {isEditing && published ? (
            <Link
              className="btn btn--outline"
              href={`/blog/${resolvedSlug}`}
              target="_blank"
            >
              View live ↗
            </Link>
          ) : null}

          <button
            type="button"
            className="btn btn--outline"
            disabled={saving}
            onClick={() => void save(false)}
          >
            {saving ? "Saving..." : "Save draft"}
          </button>

          <button
            type="button"
            className="btn btn--solid"
            disabled={saving}
            onClick={() => void save(true)}
          >
            {saving
              ? "Saving..."
              : published
                ? "Update live"
                : "Publish"}
          </button>
        </div>
      </div>

      {statusMessage ? (
        <div
          className={`admin-banner mono mono--sm ${
            statusMessage.type === "error" ? "is-error" : "is-success"
          }`}
          role={statusMessage.type === "error" ? "alert" : "status"}
        >
          {statusMessage.text}
        </div>
      ) : null}

      <div className="admin-editor__grid">
        <div className="admin-editor__main">
          <div className="admin-panel">
            <label className="field">
              <span className="mono mono--sm field__label">Headline</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="How to speed up a Shopify storefront for Indian mobile users"
              />
            </label>

            <div className="admin-editor__row">
              <label className="field">
                <div className="admin-field-row">
                  <span className="mono mono--sm field__label">URL slug</span>
                  <button
                    type="button"
                    className="mono mono--sm admin-text-btn"
                    onClick={() => {
                      setSlug(slugify(title));
                      setSlugTouched(false);
                    }}
                  >
                    Auto
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="shopify-speed-indian-mobile"
                />
              </label>

              <label className="field">
                <span className="mono mono--sm field__label">Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {BLOG_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <div className="admin-field-row">
                <span className="mono mono--sm field__label">Excerpt</span>
                <span className="mono mono--sm muted">
                  {excerpt.length} / 200
                </span>
              </div>
              <textarea
                rows={2}
                required
                maxLength={320}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="One- or two-sentence summary shown on /blog and used as meta description fallback."
              />
            </label>
          </div>

          <div className="admin-panel">
            <div className="admin-editor__tabs">
              <div className="admin-tab-group" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "write"}
                  className={`mono mono--sm admin-tab${
                    tab === "write" ? " is-active" : ""
                  }`}
                  onClick={() => setTab("write")}
                >
                  Write (Markdown)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "preview"}
                  className={`mono mono--sm admin-tab${
                    tab === "preview" ? " is-active" : ""
                  }`}
                  onClick={() => setTab("preview")}
                >
                  Preview
                </button>
              </div>

              <span className="mono mono--sm muted">
                {wordCount} words · {readingTime} min read
              </span>
            </div>

            {tab === "write" ? (
              <label className="field">
                <span className="mono mono--sm muted admin-md-hint">
                  Supports ## headings, **bold**, *italic*, - lists, &gt; quotes,
                  [links](https://...), and ```code```
                </span>
                <textarea
                  className="admin-md-textarea"
                  rows={16}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={`## Why storefront speed matters\n\nWrite your article in clean Markdown...`}
                />
              </label>
            ) : (
              <div className="admin-md-preview">
                {content.trim() ? (
                  <MarkdownContent source={content} />
                ) : (
                  <p className="muted">Nothing to preview yet.</p>
                )}
              </div>
            )}
          </div>
        </div>

        <aside className="admin-editor__aside">
          <div className="admin-panel">
            <h2 className="mono mono--sm admin-panel__title">Publishing</h2>

            <label className="admin-switch">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <span>
                {published ? "Published (visible on /blog)" : "Draft (hidden)"}
              </span>
            </label>

            <label className="field">
              <span className="mono mono--sm field__label">
                Tags (comma separated)
              </span>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="shopify, bangalore, ecommerce, seo"
              />
            </label>
          </div>

          <div className="admin-panel">
            <div className="admin-field-row">
              <h2 className="mono mono--sm admin-panel__title">
                Cover / Hero image
              </h2>
              <span className="mono mono--sm muted">1 per article</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              className="visually-hidden"
              disabled={uploadingCover}
              onChange={(e) => void handleCoverFile(e.target.files?.[0])}
            />

            {coverImage ? (
              <div className="admin-cover">
                <div className="admin-cover__frame">
                  <img
                    src={coverImage}
                    alt={title ? `${title} cover preview` : "Cover preview"}
                  />
                </div>
                <div className="admin-cover__actions">
                  <button
                    type="button"
                    className="btn btn--outline"
                    disabled={uploadingCover}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {uploadingCover ? "Uploading..." : "Replace image"}
                  </button>
                  <button
                    type="button"
                    className="mono mono--sm admin-text-btn is-danger"
                    disabled={uploadingCover}
                    onClick={() => void handleRemoveCover()}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`admin-upload-box${coverDragActive ? " is-drag" : ""}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setCoverDragActive(true);
                }}
                onDragLeave={() => setCoverDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setCoverDragActive(false);
                  void handleCoverFile(e.dataTransfer.files?.[0]);
                }}
              >
                <p className="mono mono--sm muted">
                  16:9 hero · JPG, PNG, WebP, AVIF (max 10 MB)
                </p>
                <button
                  type="button"
                  className="btn btn--outline"
                  disabled={uploadingCover}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadingCover ? "Uploading to ImageKit..." : "Upload cover image"}
                </button>
              </div>
            )}

            <label className="field">
              <span className="mono mono--sm field__label">
                ImageKit URL (auto-filled or paste)
              </span>
              <input
                type="url"
                value={coverImage}
                onChange={(e) => {
                  setCoverImage(e.target.value);
                  if (coverImageFileId && e.target.value.trim() !== coverImage) {
                    setCoverImageFileId("");
                  }
                }}
                placeholder="https://ik.imagekit.io/..."
              />
            </label>
          </div>

          <div className="admin-panel">
            <h2 className="mono mono--sm admin-panel__title">SEO Metadata</h2>

            <label className="field">
              <div className="admin-field-row">
                <span className="mono mono--sm field__label">SEO Title</span>
                <span className="mono mono--sm muted">
                  {seoTitle.length} / 60
                </span>
              </div>
              <input
                type="text"
                maxLength={100}
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to Headline"
              />
            </label>

            <label className="field">
              <div className="admin-field-row">
                <span className="mono mono--sm field__label">
                  Meta Description
                </span>
                <span className="mono mono--sm muted">
                  {seoDescription.length} / 160
                </span>
              </div>
              <textarea
                rows={3}
                maxLength={220}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Defaults to Excerpt"
              />
            </label>

            <div className="admin-serp-preview">
              <p className="mono mono--sm muted">Search preview</p>
              <p className="admin-serp-preview__url">
                https://{site.domain}/blog/{resolvedSlug}
              </p>
              <p className="admin-serp-preview__title">{resolvedSeoTitle}</p>
              <p className="admin-serp-preview__desc">{resolvedSeoDesc}</p>
            </div>
          </div>

          {isEditing ? (
            <div className="admin-panel admin-panel--danger">
              <h2 className="mono mono--sm admin-panel__title">Danger zone</h2>
              {!confirmDelete ? (
                <button
                  type="button"
                  className="btn btn--outline admin-danger-btn"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete article
                </button>
              ) : (
                <div className="admin-confirm-row">
                  <button
                    type="button"
                    className="btn btn--solid admin-danger-solid"
                    disabled={deleting}
                    onClick={handleDelete}
                  >
                    {deleting ? "Deleting..." : "Confirm delete"}
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline"
                    disabled={deleting}
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </aside>
      </div>
    </form>
  );
}
