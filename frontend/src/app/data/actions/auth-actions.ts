"use server";
import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  registerUserService,
  loginUserService,
  sendArtistAccount,
} from "@/app/data/services/auth-service";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import { getUserByEmail } from "@/queries/user";

const config = {
  maxAge: 60 * 60 * 24 * 7,
  path: "/",
  domain: process.env.HOST ?? "localhost",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
};

const schemaRegister = z
  .object({
    password: z.string().min(6).max(100, {
      message: "Password must be between 6 and 100 characters",
    }),
    username: z.string().min(3).max(100, {
      message: "Username must be between 3 and 100 characters",
    }),
    confirmPassword: z.string().min(6).max(100, {
      message: "Password must be between 6 and 100 characters",
    }),
    email: z.string().email({
      message: "Please enter a valid email address",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

interface AuthState {
  zodErrors: Record<string, string[]> | null;
  strapiErrors: StrapiErrorsT | null;
  message: string | null;
  error: string | null;
}

export async function registerUserAction(
  prevState: AuthState,
  formData: FormData
) {
  const validatedFields = schemaRegister.safeParse({
    password: formData.get("password"),
    email: formData.get("email"),
    confirmPassword: formData.get("confirmPassword"),
    username: formData.get("username"),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      zodErrors: validatedFields.error.flatten().fieldErrors,
      strapiErrors: null,
      message: "Missing Fields. Failed to Register.",
    };
  }

  const responseData = await registerUserService(validatedFields.data);

  if (!responseData) {
    return {
      ...prevState,
      strapiErrors: null,
      zodErrors: null,
      message: "Oops! Something went wrong. Please try again.",
    };
  }

  if (responseData.error) {
    return {
      ...prevState,
      strapiErrors: responseData.error,
      zodErrors: null,
      message: "Failed to Register.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("jwt", responseData.jwt, config);

  redirect("/");
}

const schemaLogin = z.object({
  identifier: z
    .string()
    .min(3, {
      message: "E-mail not valid",
    })
    .max(100, {
      message: "E-mail not valid",
    }),
  password: z
    .string()
    .min(6, {
      message: "Wrong password",
    })
    .max(100, {
      message: "Wrong password",
    }),
});

export async function loginUserAction(
  prevState: AuthState,
  formData: FormData
) {
  const validatedFields = schemaLogin.safeParse({
    identifier: formData.get("identifier"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      zodErrors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Login.",
    };
  }

  const responseData = await loginUserService(validatedFields.data);

  if (!responseData) {
    return {
      ...prevState,
      strapiErrors: responseData.error,
      zodErrors: null,
      message: "Oops! Something went wrong. Please try again.",
    };
  }

  if (responseData.error) {
    return {
      ...prevState,
      strapiErrors: responseData.error,
      zodErrors: null,
      message: "Failed to Login.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("jwt", responseData.jwt, config);

  redirect("/");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.set("jwt", "", { ...config, maxAge: 0 });
  redirect("/");
}

const schemaArtist = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(100),
});

const generateRandomPassword = (length: number) => {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
};

export async function artistAccountAction(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  prevState = {
    ...prevState,
    zodErrors: null,
    strapiErrors: null,
    message: null,
    error: null,
  };
  const validatedFields = schemaArtist.safeParse({
    email: formData.get("email"),
    username: formData.get("username"),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      zodErrors: validatedFields.error.flatten().fieldErrors,
      strapiErrors: null,
      error: "Missing Fields. Failed to Request Artist Account.",
    };
  }
  const randomPassword = generateRandomPassword(12);
  const email = validatedFields.data.email;
  const username = validatedFields.data.username;

  const user = await getUserByEmail(email);
  if (user) {
    return {
      ...prevState,
      error: "Email already in use.",
    };
  }

  try {
    await sendArtistAccount(email, username, randomPassword);
  } catch (error) {
    console.error("Error sending artist account email:", error);
    return {
      zodErrors: null,
      strapiErrors: null,
      message: null,
      error: "Failed to Request Artist Account.",
    };
  }

  return {
    zodErrors: null,
    strapiErrors: null,
    message: "Artist Account Requested.",
    error: null,
  };
}
