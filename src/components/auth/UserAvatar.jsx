"use client";

import Image from "next/image";
import { useState } from "react";

const UserAvatar = ({ user, size = 40 }) => {
  const [failedImage, setFailedImage] = useState("");

  const initials =
    (user.name || "User")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "U";

  const image = typeof user.image === "string" ? user.image : "";

  return (
    <span
      style={{
        width: size,
        height: size,
      }}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 font-extrabold text-primary ${
        size >= 80 ? "text-3xl" : "text-sm"
      }`}
    >
      {image.startsWith("https://") && failedImage !== image ? (
        <Image
          src={image}
          alt={`${user.name || "User"} profile photo`}
          fill
          sizes={`${size}px`}
          unoptimized
          referrerPolicy="no-referrer"
          onError={() => setFailedImage(image)}
          className="object-cover"
        />
      ) : (
        initials
      )}
    </span>
  );
};

export default UserAvatar;
