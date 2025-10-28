import ServerRendered from "@/components/todos/ServerRendered";
import TodosList from "@/components/todos/TodosList";

async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data;
}

export default async function Home() {
  const todos = await getTodos();
  console.log(todos);
  return (
    <>
      <TodosList>
        <ServerRendered />
      </TodosList>
    </>
  );
}
