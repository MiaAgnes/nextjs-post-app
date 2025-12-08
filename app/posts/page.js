import PostCard from "@/components/PostCard";
import Link from "next/link";
import styles from "./page.module.css";

// Server Component
export default async function PostsPage() {
  const url = `${process.env.NEXT_PUBLIC_FB_DB_URL}/posts.json`;
  const response = await fetch(url);
  const dataObject = await response.json();

  const posts = dataObject ? Object.keys(dataObject).map(key => ({
    id: key,
    ...dataObject[key]
  })) : [];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <section className={styles.grid}>
          {posts.map(post => (
            <Link href={`/posts/${post.id}`} key={post.id}>
              <PostCard post={post} />
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
