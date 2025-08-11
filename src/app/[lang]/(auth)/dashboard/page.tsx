import Link from "next/link";

export const dynamic = "force-static";

interface Post {
  id: number;
  title: string;
  body: string;
}

// Server Component that fetches data
export default async function Dashboard() {
  // Fetch posts from JSONPlaceholder API (this runs on the server)
  const response = await fetch("https://jsonplaceholder.typicode.com/photos", {
    cache: "force-cache",
    next: {
      tags: ["posts"],
    },
  });

  const posts = await response.json();
  console.log("fetching..");
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Data fetched from server component:</p>
      <Link href="/">← Back to Home</Link>
      <ul>
        {posts.map((post: Post) => (
          <li key={post.id} style={{ marginBottom: "1rem" }}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
