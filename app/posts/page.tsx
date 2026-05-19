// app/posts/page.tsx
// Server Component — Vault secret ашиглан API дуудна

import { vaultSecret } from "@/lib/vault";
import { PostCard } from "@/components/PostCard";

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// Vault-аас API_URL secret уншиж fetch хийдэг server-side функц
async function getPosts(): Promise<Post[]> {
  const apiUrl = vaultSecret("API_URL", process.env.API_URL);

  const res = await fetch(`${apiUrl}/posts`, {
    // Next.js 14+ cache тохиргоо
    next: { revalidate: 60 }, // 60 секунд тутамд дахин fetch хийнэ
  });

  if (!res.ok) {
    throw new Error(`POST жагсаалт татахад алдаа: ${res.status}`);
  }

  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="posts-page">
      <header className="page-header">
        <div className="header-inner">
          <span className="label">Vault CSI · jsonplaceholder</span>
          <h1>Нийтлэлүүд</h1>
          <p className="subtitle">
            Vault CSI Driver-ээр mount хийгдсэн{" "}
            <code>API_URL</code> secret ашиглан татсан өгөгдөл
          </p>
        </div>
        <div className="post-count">{posts.length} нийтлэл</div>
      </header>

      <section className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </main>
  );
}
