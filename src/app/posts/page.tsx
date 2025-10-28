import { getPosts } from "./getPosts";
import { createPost } from "./actions";

export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const posts = await getPosts();
  const timestamp = new Date().toLocaleTimeString();

  return (
    <div style={{ padding: "1rem" }}>
      <h1>📝 Posts (Server Rendered)</h1>
      <p>Last Rendered at: <strong>{timestamp}</strong></p>

      <form action={createPost} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="title"
          placeholder="Enter new post title"
          required
          style={{
            border: "1px solid #ccc",
            padding: "0.5rem",
            marginRight: "0.5rem",
          }}
        />
        <button type="submit">Add Post</button>
      </form>
      <ul>
  {posts.map((p: {
    id: number, title: string, random: number
  }) => (
    <li key={p.id}>
      {p.title} — <small>{p.random}</small>
    </li>
  ))}
</ul>
    </div>
  );
}
