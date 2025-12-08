import FormPost from "@/components/FormPost";
import styles from "./page.module.css";
import { redirect } from "next/navigation";

export default async function CreatePostPage() {
  // Server Action to handle post creation
  async function createPost(formData) {
    "use server";
    const caption = formData.get("caption");
    const image = formData.get("image");
    // optionally uid could be added here

    const url = `${process.env.NEXT_PUBLIC_FB_DB_URL}/posts.json`;
    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ caption, image })
    });

    if (response.ok) {
      redirect("/posts");
    }
  }

  return (
    <section className={styles.formPage}>
      <div className={styles.container}>
        <h1>Create Post</h1>
        <FormPost action={createPost} />
      </div>
    </section>
  );
}
