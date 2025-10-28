"use client";

import { ReactNode } from "react";

const TodosList = ({ children }: { children: ReactNode }) => {
  const handlePrompt = () => {
    alert("Hello");
  };
  return (
    <div className="flex">
      <h1>TodosList</h1>
      <button onClick={handlePrompt}>Click Me</button>
      {children}
    </div>
  );
};

export default TodosList;
