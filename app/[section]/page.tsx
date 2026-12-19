import Link from "next/link";
import { getPostsBySection, SECTIONS, type Section } from "@/lib/content";
import Subscribe from "@/components/Subscribe";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map((section) => ({
    section,
  }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const posts = getPostsBySection(section as Section);

  return (
    <main className="prose mx-auto px-4 py-12 dark:prose-invert">
      <h1 className="capitalize">{section}</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.url}>
            <Link href={post.url}>{post.title}</Link>
            <p>{post.summary}</p>
          </li>
        ))}
      </ul>
      <Subscribe />
    </main>
  );
}
