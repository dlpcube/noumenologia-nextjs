// Take URL, find matching post, turn mdx into HTML.

import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import { getAllPosts, getPost, SECTIONS, type Section } from "@/lib/content";
import type { Metadata } from "next";
import Subscribe from "@/components/Subscribe";

export const dynamicParams = false; // unknown URLs 404 instead of rendering

export function generateStaticParams() {
  // TODO: return getAllPosts() mapped to { section, slug }

  return getAllPosts().map((p) => ({
    section: p.section,
    slug: p.slug,
  }));
}

// Per-post SEO data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string[] }>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const post = getPost(section as Section, slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ section: string; slug: string[] }>;
}) {
  const { section, slug } = await params;
  const post = getPost(section as Section, slug);
  if (!post) notFound();

  return (
    <article className="prose prose-lg prose-neutral mx-auto max-w-prose px-4 py-12 dark:prose-invert">
      <h1>{post.title}</h1>
      <MDXRemote
        source={post.content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkMath, remarkGfm],
            rehypePlugins: [rehypeKatex, rehypeSlug],
          },
        }}
      />

      <Subscribe />
    </article>
  );
}
