import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStrapiURL(path = "") {
  return `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:1337"}${path}`;
}

export const fetchProgram = async () => {
  try {
    const STRAPI_URL = getStrapiURL();
    // fetch programs from Strapi backend
    const response = await fetch(`${STRAPI_URL}/api/programs?populate=*`);
    // if response is not ok
    if (!response.ok) {
      const errorDetails = await response.text();
      throw new Error(
        `Error fetching Programs: ${response.status} ${response.statusText} - ${errorDetails}`
      );
    }

    // return fetched programs
    const result = await response.json();
    return result;
  } catch (error: unknown) {
    // throw new error
    if (error instanceof Error) {
      throw new Error(`Failed to fetch images: ${error.message}`);
    } else {
      throw new Error(`Failed to fetch images: ${String(error)}`);
    }
  }
};

