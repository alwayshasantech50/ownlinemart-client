import Link from "next/link";
import { Layers } from "lucide-react";

const Logo = ({ light = false }) => {
  return (
    <Link
      href="/"
      aria-label="OwnlineMart home"
      className="inline-flex items-center gap-2.5"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-content shadow-sm">
        <Layers size={24} aria-hidden="true" />
      </span>

      <span
        className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
          light ? "text-white" : "text-base-content"
        }`}
      >
        Ownline
        <span className={light ? "text-violet-300" : "text-primary"}>
          Mart.
        </span>
      </span>
    </Link>
  );
};

export default Logo;
