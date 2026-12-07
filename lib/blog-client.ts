import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  type DocumentData,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  type BlogPost,
  type BlogPostInput,
  estimateReadingTime,
  slugify,
} from "@/lib/blog-types";
import { getFirebaseDb } from "@/lib/firebase";

const COLLECTION = "posts";

function readIsoDate(value: unknown): string {
  if (typeof value === "string") return value;
  if (
    value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as { toDate: unknown }).toDate === "function"
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return "";
}

function mapDoc(id: string, data: DocumentData): BlogPost {
  const publishedAt = readIsoDate(data.publishedAt) || null;
  return {
    id,
    title: typeof data.title === "string" ? data.title : "",
    slug: typeof data.slug === "string" ? data.slug : "",
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    content: typeof data.content === "string" ? data.content : "",
    category: typeof data.category === "string" ? data.category : "Engineering",
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === "string")
      : [],
    coverImage: typeof data.coverImage === "string" ? data.coverImage : "",
    coverImageFileId:
      typeof data.coverImageFileId === "string" ? data.coverImageFileId : "",
    seoTitle: typeof data.seoTitle === "string" ? data.seoTitle : "",
    seoDescription:
      typeof data.seoDescription === "string" ? data.seoDescription : "",
    published: Boolean(data.published),
    readingTime:
      typeof data.readingTime === "number" && data.readingTime > 0
        ? data.readingTime
        : estimateReadingTime(typeof data.content === "string" ? data.content : ""),
    authorEmail: typeof data.authorEmail === "string" ? data.authorEmail : "",
    createdAt: readIsoDate(data.createdAt),
    updatedAt: readIsoDate(data.updatedAt),
    publishedAt,
  };
}

export async function listAllPosts(): Promise<BlogPost[]> {
  const db = getFirebaseDb();
  const snap = await getDocs(collection(db, COLLECTION));
  const posts = snap.docs.map((item) => mapDoc(item.id, item.data()));

  return posts.sort((a, b) => {
    const aTime = new Date(a.updatedAt || a.createdAt).getTime() || 0;
    const bTime = new Date(b.updatedAt || b.createdAt).getTime() || 0;
    return bTime - aTime;
  });
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  const db = getFirebaseDb();
  const snap = await getDoc(doc(db, COLLECTION, id));
  if (!snap.exists()) return null;
  return mapDoc(snap.id, snap.data());
}

async function assertUniqueSlug(slug: string, excludeId?: string): Promise<void> {
  const db = getFirebaseDb();
  const q = query(collection(db, COLLECTION), where("slug", "==", slug));
  const snap = await getDocs(q);

  const conflict = snap.docs.find((item) => item.id !== excludeId);
  if (conflict) {
    throw new Error(`Slug "${slug}" is already used by another post.`);
  }
}

export async function createPost(
  input: BlogPostInput,
  authorEmail: string,
): Promise<string> {
  const db = getFirebaseDb();
  const cleanSlug = slugify(input.slug || input.title);
  if (!cleanSlug) {
    throw new Error("Please add a valid title or URL slug.");
  }

  await assertUniqueSlug(cleanSlug);

  const now = new Date().toISOString();
  const docRef = await addDoc(collection(db, COLLECTION), {
    title: input.title.trim(),
    slug: cleanSlug,
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    category: input.category.trim() || "Engineering",
    tags: input.tags.map((t) => t.trim()).filter(Boolean),
    coverImage: input.coverImage.trim(),
    coverImageFileId: input.coverImageFileId.trim(),
    seoTitle: input.seoTitle.trim(),
    seoDescription: input.seoDescription.trim(),
    published: input.published,
    readingTime: estimateReadingTime(input.content),
    authorEmail,
    createdAt: now,
    updatedAt: now,
    publishedAt: input.published ? now : null,
  });

  return docRef.id;
}

export async function updatePost(
  id: string,
  input: BlogPostInput,
  existingPublishedAt: string | null,
): Promise<void> {
  const db = getFirebaseDb();
  const cleanSlug = slugify(input.slug || input.title);
  if (!cleanSlug) {
    throw new Error("Please add a valid title or URL slug.");
  }

  await assertUniqueSlug(cleanSlug, id);

  const now = new Date().toISOString();
  await updateDoc(doc(db, COLLECTION, id), {
    title: input.title.trim(),
    slug: cleanSlug,
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    category: input.category.trim() || "Engineering",
    tags: input.tags.map((t) => t.trim()).filter(Boolean),
    coverImage: input.coverImage.trim(),
    coverImageFileId: input.coverImageFileId.trim(),
    seoTitle: input.seoTitle.trim(),
    seoDescription: input.seoDescription.trim(),
    published: input.published,
    readingTime: estimateReadingTime(input.content),
    updatedAt: now,
    publishedAt: input.published ? existingPublishedAt || now : null,
  });
}

export async function setPostPublished(
  id: string,
  published: boolean,
  existingPublishedAt: string | null,
): Promise<void> {
  const db = getFirebaseDb();
  const now = new Date().toISOString();
  await updateDoc(doc(db, COLLECTION, id), {
    published,
    updatedAt: now,
    publishedAt: published ? existingPublishedAt || now : null,
  });
}

export async function deletePost(id: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, COLLECTION, id));
}
