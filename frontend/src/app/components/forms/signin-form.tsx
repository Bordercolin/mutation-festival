"use client";

import { useActionState } from "react";
import { loginUserAction } from "@/app/data/actions/auth-actions";

import { ZodErrors } from "@/app/components/custom/zod-errors";

import StrapiErrors from "@/app/components/custom/strapi-errors";
import { SubmitButton } from "@/app/components/custom/submit-button";
import Input from "@/app/components/global/input/input";
import styles from "./form.module.css";
import Link from "next/link";
import { StrapiErrorsT } from "@/types/StrapiErrors";

const INITIAL_STATE: {
  zodErrors: { identifier?: string[]; password?: string[] };
  strapiErrors: StrapiErrorsT | null;
  data: { identifier?: string } | null;
  message: string;
  loading: boolean;
  error: string;
} = {
  zodErrors: { identifier: [], password: [] },
  strapiErrors: null,
  data: null,
  message: "",
  loading: false,
  error: "",
};

export function SigninForm() {
  const [formState, formAction] = useActionState(
    loginUserAction,
    INITIAL_STATE
  );
  return (
    <div className={styles.formContainer}>
      <h1 className="header-style text-center">Login</h1>
      <form action={formAction}>
        <div className={styles.inputWrapper}>
          <Input
            label="Email"
            id="identifier"
            inputName="identifier"
            type="text"
            placeholder="username or email"
            htmlFor="identifier"
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.identifier
                  ? formState.zodErrors.identifier
                  : []
              }
            />
          </div>
        </div>

        <div className={styles.inputWrapper}>
          <Input
            label="Password"
            id="password"
            inputName="password"
            type="password"
            placeholder="password"
            htmlFor="password"
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.password
                  ? formState.zodErrors.password
                  : []
              }
            />
          </div>
        </div>

        <div className={styles.extraInfo}>
          New here?{" "}
          <Link href="/register">
            <span className={styles.highlighted}>Sign up</span>
          </Link>{" "}
          <br />
          Forgot your{" "}
          <Link href="/forgot-password">
            <span className={styles.highlighted}>Password</span>
          </Link>{" "}
          ? <br />
          Click{" "}
          <Link href="/artist-login">
            <span className={styles.highlighted}>here</span>
          </Link>{" "}
          if you are an artist
        </div>

        <SubmitButton
          text="Login"
          loadingText="Logging in..."
          loading={"loading" in formState && !!formState.loading}
        />
        <StrapiErrors error={formState?.strapiErrors} />
      </form>
    </div>
  );
}
