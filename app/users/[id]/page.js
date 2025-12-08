import UserCard from "@/components/UserCard";
import PostCard from "@/components/PostCard";
import DeleteUserButton from "@/components/DeleteUserButton";
import Link from "next/link";
import { redirect } from "next/navigation";
import styles from "./page.module.css";

export default async function UserPage({ params }) {
  const { id } = await params;
  const url = `${process.env.NEXT_PUBLIC_FB_DB_URL}/users/${id}.json`;
  const response = await fetch(url);
  const user = await response.json();

  // Fetch posts for this user (filter by uid)
  const postsUrl = `${process.env.NEXT_PUBLIC_FB_DB_URL}/posts.json?orderBy="uid"&equalTo="${id}"`;
  const postsRes = await fetch(postsUrl);
  const postsObject = await postsRes.json();
  const posts = postsObject ? Object.keys(postsObject).map(key => ({ id: key, ...postsObject[key] })) : [];

  // Server Action to handle user deletion
  async function deleteUser() {
    "use server"; // runs on server
    const response = await fetch(url, {
      method: "DELETE"
    });
    if (response.ok) {
      redirect("/users");
    }
  }

  return (
    <main className={styles.userPage}>
      <div className={styles.container}>
        <h1>{user.name}</h1>
        <div className={styles.userCardWrap}>
          <UserCard user={user} />
        </div>
        {posts.length > 0 && (
          <section className={styles.grid}>
            <h2>Posts by {user.name}</h2>
            {posts.map(post => (
              <Link href={`/posts/${post.id}`} key={post.id}>
                <PostCard post={post} />
              </Link>
            ))}
          </section>
        )}
        <div className={styles.btns}>
          <DeleteUserButton deleteAction={deleteUser} />
          <Link href={`/users/${id}/update`}>
            <button className={styles.btnUpdate}>Update user</button>
          </Link>
        </div>
      </div>
    </main>
  );
}
