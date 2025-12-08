import FormUser from "@/components/FormUser";
import styles from "./page.module.css";
import { redirect } from "next/navigation";

export default async function CreateUserPage() {
  // Server Action to handle user creation
  async function createUser(formData) {
    "use server";
    const name = formData.get("name");
    const title = formData.get("title");
    const image = formData.get("image");

    const url = `${process.env.NEXT_PUBLIC_FB_DB_URL}/users.json`;
    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ name, title, image })
    });

    if (response.ok) {
      redirect("/users");
    }
  }

  return (
    <section className={styles.formPage}>
      <div className={styles.container}>
        <h1>Create User</h1>
        <FormUser action={createUser} />
      </div>
    </section>
  );
}
