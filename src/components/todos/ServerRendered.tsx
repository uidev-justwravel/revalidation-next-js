import React from "react";

async function handleSubmit(formData: FormData) {
  "use server";

  const name = formData.get("name");
  console.log("Form submitted on server with:", name);
}

const ServerRendered = () => {
  console.log("I am server Rendered");

  return (
    <div style={{ padding: "1rem" }}>
      <h2>This is a Server Component with a Server Action</h2>
      <form action={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          style={{
            border: "1px solid #ccc",
            padding: "0.5rem",
            marginRight: "0.5rem",
          }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default ServerRendered;
