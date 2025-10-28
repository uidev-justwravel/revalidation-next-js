"use server"
export async function getPosts() {
  const random = Math.random().toFixed(5);
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=5&rand=${random}`, {
    next: { tags: ["posts"] },
  });

  const data = await res.json();
  console.log("calling me again")
  return data.map((p: {id: number, title: string}) => ({ ...p, random }));
}
