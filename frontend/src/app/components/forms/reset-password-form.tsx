"use client";

import { useState, startTransition } from "react";
import { useActionState } from "react";
import { resetPasswordAction } from "@/app/data/actions/password-actions";

import styles from "./form.module.css";

import { ZodErrors } from "@/app/components/custom/zod-errors";
import StrapiErrors from "@/app/components/custom/strapi-errors";
import Input from "../global/input/input";
import { SubmitButton } from "../custom/submit-button";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { StrapiErrorsT } from "@/types/StrapiErrors";


const INITIAL_STATE: {
  zodErrors: { password?: string[]; confirmPassword?: string[] } | null;
  strapiErrors: StrapiErrorsT | null;
  data: { password: string; confirmPassword: string } | null;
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

export function ResetPasswordForm() {
  const [formState, formAction] = useActionState(
    resetPasswordAction,
    INITIAL_STATE
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    if (token) {
      formData.append("token", token);
    }
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className={styles.formContainer}>
      <h1 className="header-style text-center">Reset Password</h1>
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
          <StrapiErrors error={formState?.strapiErrors} />
        )}

        <div className={styles.inputWrapper}>
          <Input
            label="New Password"
            id="password"
            inputName="password"
            type="password"
            placeholder="New Password"
            htmlFor="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
        <div className={styles.inputWrapper}>
          <Input
            label="Confirm Password"
            id="confirmPassword"
            inputName="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            htmlFor="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.confirmPassword
                  ? formState.zodErrors.confirmPassword
                  : []
              }
            />
          </div>
        </div>

        <SubmitButton
          className=""
          text="Reset Password"
          loading={"loading" in formState && !!formState.loading}
          loadingText="Resetting..."
        />
        <div className={styles.extraInfo}>
          Back to{" "}
          <Link href="/login">
            <span className={styles.highlighted}>login?</span>
          </Link>
        </div>
      </form>
    </div>
  );
}
