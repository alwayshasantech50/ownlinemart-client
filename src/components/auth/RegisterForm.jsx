"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";

import { authClient } from "@/lib/auth-client";

const RegisterForm = ({ destination = "/dashboard" }) => {
  const router = useRouter();

  const loginHref = `/login?next=${encodeURIComponent(destination)}`;

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const showError = (message) => {
    setErrorMessage(message);
    toast.error(message);
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setErrorMessage("");

    const form = new FormData(event.currentTarget);

    const name = form.get("name").trim();
    const email = form.get("email").trim();
    const image = form.get("image").trim();
    const password = form.get("password");

    if (name.length < 2) {
      return showError("Please enter your full name.");
    }

    try {
      const imageURL = new URL(image);

      if (
        imageURL.protocol !== "https:" ||
        imageURL.username ||
        imageURL.password
      ) {
        return showError("Please enter a valid HTTPS image URL.");
      }
    } catch {
      return showError("Please enter a valid profile photo URL.");
    }

    if (password.length < 6) {
      return showError("Password must contain at least 6 characters.");
    }

    if (!/[A-Z]/.test(password)) {
      return showError("Password must contain an uppercase letter.");
    }

    if (!/[a-z]/.test(password)) {
      return showError("Password must contain a lowercase letter.");
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        image,
        password,
      });

      if (error) {
        showError(error.message || "Unable to create your account.");

        return;
      }

      toast.success("Registration submitted! Please log in.");

      router.replace(loginHref);
    } catch {
      showError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-5">
      <div>
        <label
          htmlFor="register-name"
          className="mb-2 block text-sm font-semibold"
        >
          Full name
        </label>

        <input
          id="register-name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          maxLength={80}
          required
          className="input h-12 w-full rounded-xl"
        />
      </div>

      <div>
        <label
          htmlFor="register-email"
          className="mb-2 block text-sm font-semibold"
        >
          Email address
        </label>

        <input
          id="register-email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          maxLength={254}
          required
          className="input h-12 w-full rounded-xl"
        />
      </div>

      <div>
        <label
          htmlFor="register-image"
          className="mb-2 block text-sm font-semibold"
        >
          Profile photo URL
        </label>

        <input
          id="register-image"
          name="image"
          type="url"
          placeholder="https://example.com/photo.jpg"
          maxLength={2048}
          required
          className="input h-12 w-full rounded-xl"
        />

        <p className="mt-2 text-xs text-base-content/60">
          Enter a direct HTTPS link to your profile image.
        </p>
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="mb-2 block text-sm font-semibold"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="register-password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            autoComplete="new-password"
            maxLength={128}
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

        <p className="mt-2 text-xs leading-6 text-base-content/60">
          At least 6 characters, including one uppercase and one lowercase
          letter.
        </p>
      </div>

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
        disabled={loading}
        className="btn btn-primary min-h-12 w-full rounded-xl"
      >
        {loading ? (
          <>
            <LoaderCircle
              size={19}
              className="animate-spin motion-reduce:animate-none"
            />
            Creating account...
          </>
        ) : (
          <>
            Create account
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="text-center text-xs leading-6 text-base-content/60">
        By registering, you agree to our{" "}
        <Link
          href="/terms-and-conditions"
          className="font-medium text-primary hover:underline"
        >
          Terms & Conditions
        </Link>{" "}
        and{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-primary hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <p className="border-t border-base-300 pt-5 text-center text-sm">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-bold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
