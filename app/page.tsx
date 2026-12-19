import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import Subscribe from "@/components/Subscribe";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <main className="prose mx-auto px-4 py-12 dark:prose-invert">
      <h1>Noumenologia</h1>
      <p>
        Blog on philosophy and many of its derivatives, like logic and ethics.
        There's a math section as well which will investigate several
        mathematical ideas and problems.
      </p>
      <h3>What the word Noumenologia means</h3>
      <p>
        Noumenologia is greek and combines two greek words: nooumenon, "that
        which is thought" and -logia, which is Greek for "the study of." So "the
        study of the noumena (things that are thought)."
      </p>

      <h2>Latest</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.url}>
            <Link href={post.url}>{post.title}</Link>
            <p>{post.summary}</p>
          </li>
        ))}
      </ul>

      <p>
        <Link href="/philosophy">Philosophy</Link> ·{" "}
        <Link href="/math">Math</Link>
      </p>
      <Subscribe />
    </main>
  );
}
