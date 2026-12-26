"use client";

import { useEffect, useRef, useState } from "react";

import { CloudUpload, FileArchive, X } from "lucide-react";

import toast from "react-hot-toast";

import { getFileDescriptor, formatFileSize } from "@/lib/product-upload";

const LocalImagePreview = ({ file }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);

    if (imageRef.current) {
      imageRef.current.src = url;
    }

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imageRef}
      alt={file.name}
      className="aspect-video w-full rounded-lg object-cover"
    />
  );
};

const ProductFileUpload = ({
  title,
  description,
  files,
  onChange,
  kind = "image",
  maxFiles = 1,
  disabled = false,
}) => {
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);

  const isImage = kind === "image";

  const maximumSize = isImage ? 5 * 1024 * 1024 : 20 * 1024 * 1024;

  const accept = isImage
    ? ".jpg,.jpeg,.png,.webp"
    : ".zip,.pdf,.jpg,.jpeg,.png,.webp";

  const selectFiles = (incoming) => {
    if (disabled) return;

    try {
      const selected = Array.from(incoming);

      if (selected.length === 0) {
        return;
      }

      const next = maxFiles === 1 ? selected : [...files, ...selected];

      if (next.length > maxFiles) {
        throw new Error(`You can select up to ${maxFiles} file(s).`);
      }

      for (const file of next) {
        const information = getFileDescriptor(file);

        if (isImage && !information.contentType.startsWith("image/")) {
          throw new Error("Please select an image file.");
        }

        if (file.size <= 0 || file.size > maximumSize) {
          throw new Error(
            `${file.name} exceeds the allowed file size or is empty.`,
          );
        }
      }

      onChange(next);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();

    setDragging(false);

    selectFiles(event.dataTransfer.files);
  };

  const removeFile = (index) => {
    onChange(files.filter((_, fileIndex) => fileIndex !== index));
  };

  return (
    <div>
      <h3 className="font-semibold">{title}</h3>

      <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={maxFiles > 1}
        disabled={disabled}
        aria-label={title}
        className="hidden"
        onChange={(event) => {
          selectFiles(event.target.files);
          event.target.value = "";
        }}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!disabled) {
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`mt-4 rounded-2xl border-2 border-dashed p-7 text-center transition-colors ${
          dragging
            ? "border-primary bg-violet-50"
            : "border-base-300 bg-base-200/40"
        }`}
      >
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-violet-100 text-primary">
          <CloudUpload size={24} />
        </div>

        <p className="mt-4 text-sm font-semibold">
          Drag and drop your files here
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {isImage
            ? "JPG, PNG or WebP · Up to 5 MB"
            : "ZIP, PDF or images · Up to 20 MB"}
        </p>

        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="btn btn-outline btn-primary btn-sm mt-4"
        >
          Browse files
        </button>
      </div>

      {files.length > 0 && (
        <div
          className={`mt-4 grid gap-3 ${
            isImage ? "sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="relative min-w-0 rounded-xl border border-base-300 bg-base-100 p-3"
            >
              {isImage ? (
                <LocalImagePreview file={file} />
              ) : (
                <div className="flex size-12 items-center justify-center rounded-lg bg-violet-100 text-primary">
                  <FileArchive size={25} />
                </div>
              )}

              <p className="mt-3 truncate text-sm font-semibold">{file.name}</p>

              <p className="mt-1 text-xs text-slate-500">
                {formatFileSize(file.size)}
              </p>

              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                disabled={disabled}
                onClick={() => removeFile(index)}
                className="btn btn-circle btn-xs absolute right-2 top-2 bg-base-100 shadow-sm"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductFileUpload;
