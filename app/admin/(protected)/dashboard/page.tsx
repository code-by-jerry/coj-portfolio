"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { listAllPosts } from "@/lib/blog-client";
import { type BlogPost, formatPostDate } from "@/lib/blog-types";
import { waitForAuthUser } from "@/lib/firebase";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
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
        if (active) {
          setPosts(data);
        }
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load Firestore posts. Make sure Firestore Database and Rules are enabled.",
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

  const publishedCount = posts.filter((p) => p.published).length;
  const draftCount = posts.length - publishedCount;
  const totalWords = posts.reduce(
    (sum, p) => sum + p.content.trim().split(/\s+/).filter(Boolean).length,
    0,
  );

  return (
    <div className="admin-section">
      <div className="admin-page-head">
        <div>
          <span className="mono mono--sm muted">Overview</span>
          <h1 className="admin-page-title">Dashboard.</h1>
        </div>

        <div className="admin-page-head__actions">
          <Link className="btn btn--outline" href="/admin/blog">
            Manage posts
          </Link>
          <Link className="btn btn--solid" href="/admin/blog/new">
            New post <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {error ? (
        <div className="admin-banner is-error mono mono--sm" role="alert">
          {error}
        </div>
      ) : null}

      <div className="admin-stats">
        <div className="admin-stat">
          <span className="mono mono--sm muted">Total posts</span>
          <strong className="admin-stat__val">{loading ? "—" : posts.length}</strong>
        </div>
        <div className="admin-stat">
          <span className="mono mono--sm muted">Published</span>
          <strong className="admin-stat__val">
            {loading ? "—" : publishedCount}
          </strong>
        </div>
        <div className="admin-stat">
          <span className="mono mono--sm muted">Drafts</span>
          <strong className="admin-stat__val">{loading ? "—" : draftCount}</strong>
        </div>
        <div className="admin-stat">
          <span className="mono mono--sm muted">Total words</span>
          <strong className="admin-stat__val">
            {loading ? "—" : totalWords.toLocaleString()}
          </strong>
        </div>
      </div>

      <section className="admin-panel" aria-labelledby="recent-posts-title">
        <div className="admin-panel__head">
          <h2 id="recent-posts-title" className="mono mono--sm muted">
            Recent articles
          </h2>
          <Link className="mono mono--sm admin-link" href="/admin/blog">
            View all →
          </Link>
        </div>

        {loading ? (
          <p className="muted">Loading posts from Firestore...</p>
        ) : posts.length === 0 ? (
          <div className="admin-empty">
            <p className="muted">No blog posts yet.</p>
            <Link className="btn btn--outline" href="/admin/blog/new">
              Write your first post <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <ul className="admin-list">
            {posts.slice(0, 6).map((post) => (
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
                      {post.category} · {formatPostDate(post.updatedAt)}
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
                  {post.published ? (
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      View ↗
                    </Link>
                  ) : null}
                  <Link href={`/admin/blog/${post.id}`}>Edit</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
