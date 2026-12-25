"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";

import { FcGoogle } from "react-icons/fc";

import { authClient } from "@/lib/auth-client";

const LoginForm = ({ destination, initialError = "" }) => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState("");
  const [errorMessage, setErrorMessage] = useState(initialError);

  const registerHref = `/register?next=${encodeURIComponent(destination)}`;

  const showError = (message) => {
    setErrorMessage(message);
    toast.error(message);
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setErrorMessage("");

    const form = new FormData(event.currentTarget);

    const email = form.get("email").trim();
    const password = form.get("password");

    setLoading("email");

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
        rememberMe,
      });

      if (error) {
        showError(error.message || "Unable to sign in.");

        return;
      }

      toast.success("Welcome back to OwnlineMart!");

      router.replace(destination);
      router.refresh();
    } catch {
      showError("Unable to sign in. Please try again.");
    } finally {
      setLoading("");
    }
  };

  const handleGoogleLogin = async () => {
    if (loading) {
      return;
    }

    setErrorMessage("");
    setLoading("google");

    try {
      const callbackURL = window.location.origin + destination;

      const errorCallbackURL =
        window.location.origin +
        `/login?next=${encodeURIComponent(destination)}`;

      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL,
        errorCallbackURL,
      });

      if (error) {
        showError(error.message || "Google sign-in failed.");

        setLoading("");
      }
    } catch {
      showError("Unable to connect to Google. Please try again.");

      setLoading("");
    }
  };

  return (
    <div>
      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>

          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="input h-12 w-full rounded-xl"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-2 block text-sm font-semibold"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="input h-12 w-full rounded-xl pr-12"
            />

            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-4 text-base-content/60"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            className="checkbox checkbox-primary checkbox-sm"
          />
          Remember me
        </label>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={Boolean(loading)}
          className="btn btn-primary min-h-12 w-full rounded-xl"
        >
          {loading === "email" ? (
            <>
              <LoaderCircle
                size={19}
                className="animate-spin motion-reduce:animate-none"
              />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div className="divider my-6 text-xs text-base-content/50">OR</div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={Boolean(loading)}
        className="btn min-h-12 w-full rounded-xl border-base-300 bg-base-100 hover:bg-base-200"
      >
        {loading === "google" ? (
          <LoaderCircle
            size={20}
            className="animate-spin motion-reduce:animate-none"
          />
        ) : (
          <FcGoogle size={22} />
        )}
        Continue with Google
      </button>

      <p className="mt-7 border-t border-base-300 pt-5 text-center text-sm">
        New to OwnlineMart?{" "}
        <Link
          href={registerHref}
          className="font-bold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
