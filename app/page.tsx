import Link from "next/link";
import { getAllPosts } from "@/lib/content";
import Subscribe from "@/components/Subscribe";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <main className="prose mx-auto px-4 py-12">
      <h1>Noumenologia</h1>
      <p>
        Rigorous guides, essays and problem write-ups in philosophy, logic and
        mathematics.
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
