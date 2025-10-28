import { addMessage } from "./action";
import { messages } from "./data";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const timestamp = new Date().toLocaleTimeString();

  return (
    <div style={{ padding: "1.5rem", fontFamily: "sans-serif" }}>
      <h1>💬 Message Board</h1>
      <p>Last rendered at: <strong>{timestamp}</strong></p>

      <form action={addMessage} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          name="message"
          placeholder="Type a message"
          required
          style={{
            border: "1px solid #ccc",
            padding: "0.5rem",
            marginRight: "0.5rem",
          }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Add Message
        </button>
      </form>

      <ul>
        {messages.map((msg, i) => (
          <li key={i}>{msg}</li>
        ))}
      </ul>
    </div>
  );
}
