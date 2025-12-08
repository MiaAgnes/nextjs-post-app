// Server Component - simple card for a user
import Image from "next/image";
import styles from "./UserCard.module.css";

export default function UserCard({ user }) {
  return (
    <article className={styles.userCard}>
      <Image
        src={user.image || "https://placehold.co/600x400.webp?text=No+image"}
        alt={user.name}
        width={500}
        height={300}
        className={styles.userImage}
      />
      <h3>{user.name}</h3>
      <p className={styles.title}>{user.title}</p>
    </article>
  );
}
