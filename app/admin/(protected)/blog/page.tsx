"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  deletePost,
  listAllPosts,
  setPostPublished,
} from "@/lib/blog-client";
import { type BlogPost, formatPostDate } from "@/lib/blog-types";
import { waitForAuthUser } from "@/lib/firebase";
import { deleteImageKitFile } from "@/lib/imagekit-client";

type Filter = "all" | "published" | "drafts";

export default function AdminBlogListPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const user = await waitForAuthUser();
        if (!user) {
          router.replace("/admin/login?expired=1");
          return;
        }
        const data = await listAllPosts();
        if (active) setPosts(data);
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load posts.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [router]);

  async function handleTogglePublish(post: BlogPost) {
    if (busyId) return;
    setBusyId(post.id);
    setError("");

    try {
      const next = !post.published;
      await setPostPublished(post.id, next, post.publishedAt);
      const now = new Date().toISOString();
      setPosts((prev) =>
        prev.map((item) =>
          item.id === post.id
            ? {
                ...item,
                published: next,
                updatedAt: now,
                publishedAt: next ? item.publishedAt || now : null,
              }
            : item,
        ),
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Could not update post status.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(post: BlogPost) {
    if (busyId) return;
    setBusyId(post.id);
    setError("");

    try {
      const user = await waitForAuthUser();
      if (!user) {
        router.replace("/admin/login?expired=1");
        return;
      }
      const idToken = await user.getIdToken();
      await deletePost(post.id);
      if (post.coverImageFileId) {
        void deleteImageKitFile(post.coverImageFileId, idToken);
      }
      setPosts((prev) => prev.filter((item) => item.id !== post.id));
      setConfirmId(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not delete post.");
    } finally {
      setBusyId(null);
    }
  }

  const filtered = posts.filter((post) => {
    if (filter === "published" && !post.published) return false;
    if (filter === "drafts" && post.published) return false;
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.slug.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-section">
      <div className="admin-page-head">
        <div>
          <span className="mono mono--sm muted">Content</span>
          <h1 className="admin-page-title">Blog posts.</h1>
        </div>

        <Link className="btn btn--solid" href="/admin/blog/new">
          New post <span aria-hidden="true">→</span>
        </Link>
      </div>

      {error ? (
        <div className="admin-banner is-error mono mono--sm" role="alert">
          {error}
        </div>
      ) : null}

      <div className="admin-toolbar">
        <div className="admin-tab-group" role="tablist">
          {(["all", "published", "drafts"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              className={`mono mono--sm admin-tab${
                filter === tab ? " is-active" : ""
              }`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="admin-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, slug, or category..."
          aria-label="Search blog posts"
        />
      </div>

      <section className="admin-panel">
        {loading ? (
          <p className="muted">Loading posts...</p>
        ) : filtered.length === 0 ? (
          <div className="admin-empty">
            <p className="muted">
              {posts.length === 0
                ? "No posts created yet."
                : "No posts match this filter."}
            </p>
            {posts.length === 0 ? (
              <Link className="btn btn--outline" href="/admin/blog/new">
                Create first post <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        ) : (
          <ul className="admin-list">
            {filtered.map((post) => (
              <li className="admin-list__row" key={post.id}>
                <div className="admin-list__info">
                  <div className="admin-list__top">
                    <span
                      className={`admin-status mono mono--sm ${
                        post.published ? "is-live" : "is-draft"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                    <span className="mono mono--sm muted">
                      {post.category} · /blog/{post.slug} ·{" "}
                      {formatPostDate(post.updatedAt)}
                    </span>
                  </div>
                  <Link
                    href={`/admin/blog/${post.id}`}
                    className="admin-list__title"
                  >
                    {post.title}
                  </Link>
                </div>

                <div className="admin-list__actions mono mono--sm">
                  <button
                    type="button"
                    className="admin-text-btn"
                    disabled={busyId === post.id}
                    onClick={() => void handleTogglePublish(post)}
                  >
                    {post.published ? "Unpublish" : "Publish"}
                  </button>

                  {post.published ? (
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      View ↗
                    </Link>
                  ) : null}

                  <Link href={`/admin/blog/${post.id}`}>Edit</Link>

                  {confirmId === post.id ? (
                    <>
                      <button
                        type="button"
                        className="admin-text-btn is-danger"
                        disabled={busyId === post.id}
                        onClick={() => void handleDelete(post)}
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        className="admin-text-btn"
                        disabled={busyId === post.id}
                        onClick={() => setConfirmId(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="admin-text-btn is-danger"
                      onClick={() => setConfirmId(post.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
