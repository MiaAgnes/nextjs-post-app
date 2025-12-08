"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./FormPost.module.css"; // reuse existing form styles

export default function FormUser({ action, user }) {
  const [image, setImage] = useState(user?.image);

  return (
    <form action={action} className={styles.formPost}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" type="text" defaultValue={user?.name} placeholder="Full name" />

      <label htmlFor="title">Title</label>
      <input id="title" name="title" type="text" defaultValue={user?.title} placeholder="Title / role" />

      <label htmlFor="image">Image</label>
      <input
        type="url"
        name="image"
        id="image"
        defaultValue={user?.image}
        placeholder="Paste an image URL"
        onChange={event => setImage(event.target.value)}
      />

      <label htmlFor="image-preview"></label>
      <Image
        id="image-preview"
        className={styles.imagePreview}
        src={image ? image : "https://placehold.co/600x400.webp?text=Paste+image+URL"}
        width={600}
        height={400}
        alt={user?.name || "Image preview"}
      />

      <div className={styles.btns}>
        <button>{user?.name ? "Update" : "Create"}</button>
      </div>
    </form>
  );
}
