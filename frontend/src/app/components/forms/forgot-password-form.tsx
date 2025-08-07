"use client";

import { useState, startTransition } from "react";
import { useActionState } from "react";
import { forgotPasswordAction } from "@actions/password-actions";

import styles from "./form.module.css";

import { ZodErrors } from "@/app/components/custom/zod-errors";
import Input from "../global/input/input";
import { SubmitButton } from "../custom/submit-button";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import StrapiErrors from "../custom/strapi-errors";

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

export function ForgotPasswordForm() {
  const [formState, formAction] = useActionState(
    forgotPasswordAction,
    INITIAL_STATE
  );
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className={styles.formContainer}>
      <h1 className="header-style text-center">Forgot Password</h1>
      <form onSubmit={handleSubmit}>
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
        <div className={styles.inputWrapper}>
          <Input
            label="Email"
            id="email"
            inputName="email"
            type="text"
            placeholder="email"
            htmlFor="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.email ? formState.zodErrors.email : []
              }
            />
          </div>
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
