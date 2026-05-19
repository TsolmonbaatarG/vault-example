// components/PostCard.tsx
"use client";

import type { Post } from "@/app/posts/page";

interface Props {
  post: Post;
}

export function PostCard({ post }: Props) {
  return (
    <article className="post-card">
      <div className="post-id">#{post.id}</div>
      <h2 className="post-title">{post.title}</h2>
      <p className="post-body">{post.body}</p>
      <div className="post-footer">
        <span className="user-badge">User {post.userId}</span>
      </div>
    </article>
  );
}
