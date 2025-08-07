"use client";

import { useState, startTransition } from "react";
import { useActionState } from "react";
import { registerUserAction } from "@/app/data/actions/auth-actions";

import styles from "./form.module.css";

import { ZodErrors } from "@/app/components/custom/zod-errors";
import StrapiErrors from "@/app/components/custom/strapi-errors";
import Input from "../global/input/input";
import { SubmitButton } from "../custom/submit-button";
import Link from "next/link";

const INITIAL_STATE = {
  zodErrors: null,
  strapiErrors: null,
  data: null,
  message: "",
  error: null,
  loading: false,
};

export function SignupForm() {
  const [formState, formAction] = useActionState(
    registerUserAction,
    INITIAL_STATE
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className={styles.formContainer}>
      <h1 className="header-style text-center">Register</h1>
      <form onSubmit={handleSubmit}>
        {StrapiErrors && <StrapiErrors error={formState.strapiErrors} />}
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

        <div className={styles.inputWrapper}>
          <Input
            label="Password"
            id="password"
            inputName="password"
            type="password"
            placeholder="password"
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
            placeholder="Confirm password"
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

        <input type="hidden" name="username" id="username" value={email} />
        <div className={styles.extraInfo}>
          Back to{" "}
          <Link href="/login">
            <span className={styles.highlighted}>Login</span>
          </Link>
        </div>
        <SubmitButton
          className=""
          text="Register"
          loading={"loading" in formState && !!formState.loading}
          loadingText="Registering..."
        />

        <StrapiErrors error={formState?.strapiErrors} />
      </form>
    </div>
  );
}
