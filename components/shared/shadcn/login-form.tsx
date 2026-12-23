"use client";

import { cn } from "cn";

import { Button } from "@/components/shared/shadcn/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/shared/shadcn/field";
import { Input } from "@/components/shared/shadcn/input";
import { useAdminLogin } from "@/features/hooks/adminPortal/useAdminLogin";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const {
    credentials,
    handleInputChange,
    handleLogin,
    inputErrors,
    isDisabled,
  } = useAdminLogin();

  return (
    <form
      onSubmit={handleLogin}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your admin credentials below
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            name="email"
            value={credentials.email}
            onChange={handleInputChange}
            placeholder="admin123@company.com"
            required
          />
          {inputErrors.emailError && (
            <p className="text-xs text-red-700 font-semibold">
              {inputErrors.emailError}
            </p>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleInputChange}
            required
          />
          {inputErrors.passwordError && (
            <p className="text-xs text-red-700 font-semibold">
              {inputErrors.passwordError}
            </p>
          )}
        </Field>
        <Field>
          <Button
            className={`mt-4 border-slate-950/50 ${isDisabled ? "bg-slate-300 hover:bg-slate-400" : ""}`}
            variant="outline"
            type="submit"
            disabled={isDisabled}
          >
            Login
          </Button>
        </Field>
        {/* <FieldSeparator>Or continue with</FieldSeparator> */}
      </FieldGroup>
    </form>
  );
}
