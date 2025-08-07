"use server";

import { getUserMeLoader } from "./data/services/get-user-me-loader";

const STRAPI_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";

// accepted image types
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

// upload single or multiple images
export async function uploadMultipleOrSingleAction(
  prevState: Record<string, unknown>,
  formData: FormData
) {
  try {
    const response = await fetch(`${STRAPI_URL}/api/upload`, {
      method: "post",
      body: formData,
    });

    const result = await response.json();
    if (result.error) {
      return {
        uploadError: result.error.message,
        uploadSuccess: null,
      };
    }

    return {
      uploadError: null,
      uploadSuccess: "Images uploaded successfully",
    };
  } catch (error: unknown) {
    return {
      uploadError: (error as Error).message,
      uploadSuccess: null,
    };
  }
}

export async function uploadAtEntryCreationAction(
  prevState: Record<string, unknown>,
  formData: FormData
) {
  try {
    const data = Object.fromEntries(formData);
    const user = await getUserMeLoader();
    // upload file
    const uploadResponse = await fetch(`${STRAPI_URL}/api/upload`, {
      method: "post",
      body: formData,
    });

    // get result of upload
    const uploadedImage = await uploadResponse.json();
    // if error
    if (uploadedImage.error) {
      return {
        uploadError: `upload image error: ${uploadedImage.error.message}`,
        uploadSuccess: null,
      };
    }

    // create entry
    const newEntry = {
      data: {
        title: data.title,
        featured_image: uploadedImage[0]?.id,
        images: uploadedImage.slice(1).map((image: { id: number }) => image.id), // map all image IDs except the first one
        description: data.description,
        start_time: data.start_time,
        end_time: data.end_time,
        day: data.day,
        location: data.location,
        attendance_type: data.attendance_type,
        categories: data.category,
        artist: user.data.id,
      },
    };

    // Create entry API request
    const response = await fetch(`${STRAPI_URL}/api/programs`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify(newEntry),
    });

    const result = await response.json();

    if (result.error) {
      return {
        uploadError: `upload program error: ${result.error.message}`,
        uploadSuccess: null,
      };
    }

    return {
      uploadError: null,
      uploadSuccess: "Images uploaded successfully",
    };
  } catch (error: unknown) {
    return {
      uploadError: (error as Error).message,
      uploadSuccess: null,
    };
  }
}
