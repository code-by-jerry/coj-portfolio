import type { BlogPost } from "@/lib/blog-types";
import { firebaseConfig } from "@/lib/firebase";

type FirestoreValue =
  | { stringValue: string }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { timestampValue: string }
  | { nullValue: null }
  | { arrayValue: { values?: FirestoreValue[] } };

type FirestoreDocument = {
  name: string;
  fields?: Record<string, FirestoreValue>;
  createTime?: string;
  updateTime?: string;
};

type RunQueryResult = {
  document?: FirestoreDocument;
};

const FIRESTORE_QUERY_URL = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents:runQuery`;

function readString(field?: FirestoreValue): string {
  if (!field) return "";
  if ("stringValue" in field) return field.stringValue;
  if ("timestampValue" in field) return field.timestampValue;
  return "";
}

function readBoolean(field?: FirestoreValue): boolean {
  return Boolean(field && "booleanValue" in field && field.booleanValue);
}

function readNumber(field?: FirestoreValue, fallback = 1): number {
  if (!field) return fallback;
  if ("integerValue" in field) return Number(field.integerValue) || fallback;
  if ("doubleValue" in field) return Number(field.doubleValue) || fallback;
  return fallback;
}

function readStringArray(field?: FirestoreValue): string[] {
  if (!field || !("arrayValue" in field)) return [];
  return (field.arrayValue.values ?? [])
    .map((item) => readString(item))
    .filter(Boolean);
}

function mapDocument(doc: FirestoreDocument): BlogPost | null {
  const fields = doc.fields;
  if (!fields) return null;

  const id = doc.name.split("/").pop() || "";
  const title = readString(fields.title);
  const slug = readString(fields.slug);
  if (!id || !title || !slug) return null;

  const createdAt = readString(fields.createdAt) || doc.createTime || "";
  const updatedAt = readString(fields.updatedAt) || doc.updateTime || createdAt;
  const publishedAt = readString(fields.publishedAt) || null;

  return {
    id,
    title,
    slug,
    excerpt: readString(fields.excerpt),
    content: readString(fields.content),
    category: readString(fields.category) || "Engineering",
    tags: readStringArray(fields.tags),
    coverImage: readString(fields.coverImage),
    coverImageFileId: readString(fields.coverImageFileId),
    seoTitle: readString(fields.seoTitle),
    seoDescription: readString(fields.seoDescription),
    published: readBoolean(fields.published),
    readingTime: readNumber(fields.readingTime, 1),
    authorEmail: readString(fields.authorEmail),
    createdAt,
    updatedAt,
    publishedAt,
  };
}

async function runPostsQuery(
  structuredQuery: Record<string, unknown>,
): Promise<BlogPost[]> {
  if (!firebaseConfig.projectId) return [];

  try {
    const response = await fetch(FIRESTORE_QUERY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ structuredQuery }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return [];

    const rows = (await response.json()) as RunQueryResult[];
    return rows
      .map((row) => (row.document ? mapDocument(row.document) : null))
      .filter((post): post is BlogPost => post !== null);
  } catch {
    return [];
  }
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await runPostsQuery({
    from: [{ collectionId: "posts" }],
    where: {
      fieldFilter: {
        field: { fieldPath: "published" },
        op: "EQUAL",
        value: { booleanValue: true },
      },
    },
  });

  return posts.sort((a, b) => {
    const aTime = new Date(a.publishedAt || a.updatedAt || a.createdAt).getTime() || 0;
    const bTime = new Date(b.publishedAt || b.updatedAt || b.createdAt).getTime() || 0;
    return bTime - aTime;
  });
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slug) return null;

  const posts = await runPostsQuery({
    from: [{ collectionId: "posts" }],
    where: {
      compositeFilter: {
        op: "AND",
        filters: [
          {
            fieldFilter: {
              field: { fieldPath: "slug" },
              op: "EQUAL",
              value: { stringValue: slug },
            },
          },
          {
            fieldFilter: {
              field: { fieldPath: "published" },
              op: "EQUAL",
              value: { booleanValue: true },
            },
          },
        ],
      },
    },
    limit: 1,
  });

  return posts[0] ?? null;
}
