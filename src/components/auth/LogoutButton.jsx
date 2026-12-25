"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

const LogoutButton = ({ className = "", onLogout }) => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Unable to log out.");

        return;
      }

      onLogout?.();

      toast.success("Logged out successfully.");

      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-60 ${className}`}
    >
      {loading ? (
        <LoaderCircle
          size={18}
          className="animate-spin motion-reduce:animate-none"
        />
      ) : (
        <LogOut size={18} />
      )}

      {loading ? "Logging out..." : "Logout"}
    </button>
  );
};

export default LogoutButton;
