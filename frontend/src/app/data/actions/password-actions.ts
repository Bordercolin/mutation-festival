"use server";
import jwt from "jsonwebtoken";
import { sendResetPasswordEmail } from "../services/password-service";
import { getUserByEmail } from "@/queries/user";
import { z } from "zod";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import { getStrapiURL } from "@/lib/utils";

const SECRET_KEY = process.env.JWT_SECRET || "12345"; // Ensure you store this securely

const baseUrl = getStrapiURL();

interface AuthState {
  zodErrors: Record<string, string[]> | null;
  strapiErrors: StrapiErrorsT | null;
  message: string | null;
  error: string | null;
}

const schemaForgot = z.object({
  email: z.string().email(),
});

export async function forgotPasswordAction(
  prevState: AuthState,
  formData: FormData
) {
  prevState = {
    ...prevState,
    zodErrors: null,
    strapiErrors: null,
    message: null,
    error: null,
  };
  const validatedFields = schemaForgot.safeParse({
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      zodErrors: validatedFields.error.flatten().fieldErrors,
      error: "Invalid email.",
    };
  }

  const email = validatedFields.data.email;
  const user = await getUserByEmail(email);
  if (!user) {
    return {
      ...prevState,
      error: "User not found.",
    };
  }

  // Generate JWT token with user ID
  const token = jwt.sign({ id: user.id }, SECRET_KEY, {
    expiresIn: "1h", // Token expires in 1 hour
  });

  try {
    await sendResetPasswordEmail(email, token);
  } catch (errorSendEmail) {
    console.error("Error sending reset password email:", errorSendEmail);
    return {
      ...prevState,
      error: "Failed to send reset password email.",
    };
  }

  return {
    ...prevState,
    message: "Reset password email sent.",
  };
}

const schemaReset = z.object({
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
  confirmPassword: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});

export async function resetPasswordAction(
  prevState: AuthState,
  formData: FormData
) {
  prevState = {
    ...prevState,
    zodErrors: null,
    strapiErrors: null,
    message: null,
    error: null,
  };
  if (formData.get("password") !== formData.get("confirmPassword")) {
    return {
      ...prevState,
      error: "Passwords do not match.",
    };
  } else {
    const validatedFields = schemaReset.safeParse({
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    if (!validatedFields.success) {
      return {
        ...prevState,
        zodErrors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const token = formData.get("token");

    if (!token) {
      return {
        ...prevState,
        message: "Invalid token.",
      };
    }

    let userId;
    try {
      const decodedToken = jwt.verify(token as string, SECRET_KEY);
      userId = (decodedToken as jwt.JwtPayload).id;
    } catch {
      return {
        ...prevState,
        error: "Invalid or expired token.",
      };
    }

    const response = await fetch(`${baseUrl}/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({ password: validatedFields.data.password }),
    });

    if (!response.ok) {
      return {
        ...prevState,
        error: "Failed to reset password.",
      };
    }

    return {
      ...prevState,
      message: "Password reset successfully.",
    };
  }
}
