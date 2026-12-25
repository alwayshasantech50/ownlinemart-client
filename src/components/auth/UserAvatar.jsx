"use client";

import Image from "next/image";
import { useState } from "react";

const UserAvatar = ({ user }) => {
  const [failedImage, setFailedImage] = useState("");

  const initials = (user.name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  const image = user.image || "";

  return (
    <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-sm font-bold text-primary">
      {image.startsWith("https://") && failedImage !== image ? (
        <Image
          src={image}
          alt={`${user.name || "User"} profile photo`}
          fill
          sizes="40px"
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
