"use server";

import { revalidatePath } from "next/cache";
import { messages } from "./data";

export async function addMessage(formData: FormData) {
  const msg = formData.get("message")?.toString() || "";
  if (!msg.trim()) return;

  messages.push(msg);
  console.log("new message added");

  revalidatePath("/messages");
}
