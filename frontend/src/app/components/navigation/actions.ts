"use server";

import { cookies } from "next/headers";

export async function getCookie() {
  // Mutate data
  const cookieStore = await cookies();
  const jwt = cookieStore.get("jwt");
  return jwt;
}
