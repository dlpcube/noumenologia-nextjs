/* Turns .mdx files into a list of JavaScript objects */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const SECTIONS = ["philosophy", "math"] as const;
export type Section = (typeof SECTIONS)[number];

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface PostMeta {
  section: Section;
  slug: string[]; // ["nicomachean-ethics", "i-7-function-argument"]
  url: string; // "/philosophy/nicomachean-ethics/i-7-..."
  title: string;
  date: string;
  summary: string;
  type: string;
  topoics: string[];
  series?: string;
  order?: number;
  draft: boolean;
  premium: boolean;
}

export interface Post extends PostMeta {
  content: string;
}

// 2. File Discovery
function findMdxFiles(dir: string): string[] {
  // Logic: Given a folder, return the full path of every .mdx file inside it, including subfolders
  const results: string[] = [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findMdxFiles(fullPath));
    } else if (entry.name.endsWith(".mdx")) {
      results.push(fullPath);
    }
  }

  return results;
}

// 3. Parsing one file

function parsePost(filePath: string): Post {
  // read the file, matter() it, then
  // section = first folder under content/, slug = rest of path without ".mdx"
  // convert data.date (date object) to a "YYYY-MM-DD" string
  // default option fields (topics ?? [], draft ?? false, premium ?? false)

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const relative = path.relative(CONTENT_DIR, filePath);
  // philosophy/nicomachean-ethis/intellectual-virtues.mdx

  const parts = relative.replace(/\.mdx$/, "").split(path.sep);

  const section = parts[0] as Section;
  const slug = parts.slice(1);

  // Build URL

  const url = "/" + [section, ...slug].join("/");

  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date);

  // Return the object, with defaults for optinoal fields

  return {
    section,
    slug,
    url,
    date,
    content,
    title: data.title,
    summary: data.summary ?? "",
    type: data.type,
    topics: data.topics ?? [],
    series: data.series,
    order: data.order,
    draft: data.draft ?? false,
    premium: data.premium ?? false,
  };
}

// 4. Public api (what pages import)

export function getAllPosts(): Post[] {
  const files = findMdxFiles(CONTENT_DIR);
  let posts = files.map(parsePost); // parsePost each file

  if (process.env.NODE_ENV === "production") {
    posts = posts.filter((p) => !p.draft); // keep only posts where draft is false
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date)); // newest first
}

// getAllPosts filtered by section
export function getPostsBySection(section: Section): Post[] {
  return getAllPosts().filter((p) => p.section === section);
}

// find the post whose section matches and whose slug joined with "/" equals the given slug joined with "/"
export function getPost(section: Section, slug: string[]): Post | undefined {
  return getAllPosts().find(
    (p) => p.section === section && p.slug.join("/") === slug.join("/"),
  );
}
