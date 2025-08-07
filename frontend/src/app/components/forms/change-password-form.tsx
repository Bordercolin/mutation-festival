"use client";
import { useActionState } from "react";
import { forgotPasswordAction } from "@actions/password-actions";
import styles from "./form.module.css";
import { SubmitButton } from "../custom/submit-button";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import Input from "../global/input/input";
import StrapiErrors from "../custom/strapi-errors";
import { ZodErrors } from "../custom/zod-errors";

const INITIAL_STATE: {
  zodErrors: { email?: string[] } | null;
  strapiErrors: StrapiErrorsT | null;
  data: { email?: string } | null;
  message: string;
  loading: boolean;
  error: string;
} = {
  zodErrors: null,
  strapiErrors: null,
  data: null,
  message: "",
  loading: false,
  error: "",
};

interface User {
  email: string;
}

export function ChangePasswordForm({ user }: { user: User }) {
  const [formState, formAction] = useActionState(
    forgotPasswordAction,
    INITIAL_STATE
  );

  return (
    <div className={styles.formGroup}>
      <form action={formAction}>
        <h2>Reset password</h2>
        {formState.message &&
          !formState.zodErrors &&
          !formState.strapiErrors && (
            <div className={styles.successMessage}>{formState.message}</div>
          )}
        {"error" in formState && formState.error && (
          <div className={styles.errorMessage}>{formState.error}</div>
        )}
        {formState.strapiErrors && (
          <StrapiErrors error={formState.strapiErrors} />
        )}
        <Input
          label="Email"
          id="email"
          inputName="email"
          type="text"
          placeholder={user?.email}
          htmlFor="email"
        />
        <div className={styles.errorMessage}>
          <ZodErrors
            error={formState?.zodErrors?.email ? formState.zodErrors.email : []}
          />
        </div>
        <SubmitButton
          className=""
          text="Send Reset Link"
          loading={"loading" in formState && !!formState.loading}
          loadingText="Sending..."
        />
      </form>
    </div>
  );
}
