"use server";

import { revalidateTag } from "next/cache";

export async function createPost(formData: FormData) {
  const title = formData.get("title");

  console.log("✅ Post created on server:", title);
  await new Promise((r) => setTimeout(r, 1000));


// the "max" tag thing of next js 16 is still not working => NFB( Naman Found Bug )
  revalidateTag("posts");
}
