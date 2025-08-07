// src/pages/api/auth/get-user.ts
import { cookies } from "next/headers";
import { getStrapiURL } from "@/lib/utils";

import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(_: NextApiRequest, res: NextApiResponse) {
  const baseUrl = getStrapiURL();
  const url = new URL("/api/users/me", baseUrl);

  const token = (await cookies()).get("authToken")?.value;

  if (!token) {
    return res.status(401).json({ ok: false, data: null, error: "Unauthorized" });
  }

  try {
    const response = await fetch(url.href, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    if (data.error) {
      return res.status(401).json({ ok: false, data: null, error: data.error });
    }
    return res.status(200).json({ ok: true, data });
  } catch (error) {
    return res.status(500).json({ ok: false, data: null, error: (error as Error).message });
  }
}
