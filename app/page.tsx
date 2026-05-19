// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Vault CSI Demo</h1>
      <Link href="/posts">Posts харах →</Link>
    </main>
  );
}