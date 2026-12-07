"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PostEditor } from "@/components/admin/post-editor";
import { getPostById } from "@/lib/blog-client";
import type { BlogPost } from "@/lib/blog-types";
import { waitForAuthUser } from "@/lib/firebase";

export default function EditBlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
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
        const data = await getPostById(id);
        if (active) {
          if (!data) {
            setError("Post not found.");
          } else {
            setPost(data);
          }
        }
      } catch (err: unknown) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load post.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) void load();
    return () => {
      active = false;
    };
  }, [id, router]);

  if (loading) {
    return <p className="muted">Loading article...</p>;
  }

  if (error || !post) {
    return (
      <div className="admin-panel">
        <p className="enquiry__status mono mono--sm">
          {error || "Post not found."}
        </p>
        <div className="admin-empty">
          <Link className="btn btn--outline" href="/admin/blog">
            Back to posts
          </Link>
        </div>
      </div>
    );
  }

  return <PostEditor initialPost={post} />;
}
