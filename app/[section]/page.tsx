import Link from "next/link";
import { getPostsBySection, SECTIONS, type Section } from "@/lib/content";
import Subscribe from "@/components/Subscribe";
import { SERIES } from "@/lib/series";
import type { Post } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map((section) => ({
    section,
  }));
}

// function PostItem({ post }: { post: Post }) {
//   return (
//     <li className="my-4">
//       <Link href={post.url}>{post.title}</Link>
//       <p className="my-0 text-sm text-gray-600 dark:text-gray-400">
//         {post.summary}
//       </p>
//       <p className="not-prose mt-1 text-xs uppercase tracking-wide text-gray-500">
//         {post.type} · {post.topics.join(", ")}
//       </p>
//     </li>
//   );
// }

function PostItem({ post }: { post: Post }) {
  return (
    <li>
      <Link
        href={post.url}
        className="font-medium underline underline-offset-4"
      >
        {post.title}
      </Link>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {post.summary}
      </p>
      <p className="mt-1 text-xs uppercase tracking-wide text-black-100">
        {post.type} · {post.topics.join(", ")}
      </p>
    </li>
  );
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const posts = getPostsBySection(section as Section);

  const bySeries: Record<string, Post[]> = {};
  const standalone: Post[] = [];
  for (const post of posts) {
    if (post.series) (bySeries[post.series] ??= []).push(post);
    else standalone.push(post);
  }
  for (const list of Object.values(bySeries)) {
    list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  return (
    <main className="prose prose-lg dark:prose-invert mx-auto w-full max-w-prose px-4 py-12">
      {/* // <main className="prose prose-lg dark:prose-invert prose-p:my-0 prose-li:my-40 mx-auto w-full max-w-prose px-4 py-12"> */}
      <h1 className="capitalize">{section}</h1>

      {Object.entries(bySeries).map(([slug, list]) => (
        <section key={slug}>
          <h2>
            {SERIES[slug]?.title ?? slug}
            {SERIES[slug] && (
              <span className="text-base font-normal">
                {" "}
                · {SERIES[slug].author}
              </span>
            )}
          </h2>
          <ul className="not-prose space-y-5">
            {list.map((post) => (
              <PostItem key={post.url} post={post} />
            ))}
          </ul>
        </section>
      ))}

      {standalone.length > 0 && (
        <section>
          <h2>Essays and notes</h2>
          <ul className="not-prose space-y-5">
            {standalone.map((post) => (
              <PostItem key={post.url} post={post} />
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
