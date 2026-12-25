"use client";

import { useState } from "react";

import { Save, LoaderCircle, RotateCcw, LockKeyhole } from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

const getFormValues = (user) => ({
  name: user.name || "",
  image: user.image || "",
  phone: user.phone || "",
  bio: user.bio || "",
});

const validateForm = (values) => {
  if (
    values.name.length < 2 ||
    values.name.length > 80 ||
    /[\r\n\t]/.test(values.name)
  ) {
    return "Name must contain between 2 and 80 characters.";
  }

  if (values.image) {
    if (values.image.length > 2048) {
      return "Profile photo URL is too long.";
    }

    try {
      const imageURL = new URL(values.image);

      if (
        imageURL.protocol !== "https:" ||
        imageURL.username ||
        imageURL.password
      ) {
        throw new Error("Invalid URL.");
      }
    } catch {
      return "Please provide a valid HTTPS image URL.";
    }
  }

  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "");

    if (
      values.phone.length > 25 ||
      !/^\+?[0-9(). -]+$/.test(values.phone) ||
      digits.length < 7 ||
      digits.length > 15
    ) {
      return "Please enter a valid phone number.";
    }
  }

  if (values.bio.length > 500) {
    return "Bio cannot exceed 500 characters.";
  }

  return null;
};

const ProfileForm = ({ user, onSaved }) => {
  const [form, setForm] = useState(() => getFormValues(user));

  const [saving, setSaving] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const savedValues = getFormValues(user);

  const hasChanges = Object.keys(form).some(
    (field) => form[field] !== savedValues[field],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,

      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleReset = () => {
    setForm(getFormValues(user));
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving || !hasChanges) {
      return;
    }

    const values = {
      name: form.name.trim(),
      image: form.image.trim(),
      phone: form.phone.trim(),
      bio: form.bio.trim(),
    };

    const validationError = validateForm(values);

    if (validationError) {
      setErrorMessage(validationError);
      toast.error(validationError);

      return;
    }

    setSaving(true);
    setErrorMessage("");

    try {
      const data = await apiFetch("/api/profile", {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(values),
      });

      setForm(getFormValues(data.user));

      await onSaved(data.user);

      toast.success(data.message || "Profile updated successfully.");
    } catch (error) {
      const message = error.message || "Unable to update your profile.";

      setErrorMessage(message);

      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-3xl border border-base-300 bg-base-100 p-6 sm:p-8">
      <h2 className="text-xl font-extrabold">Personal information</h2>

      <p className="mt-2 text-sm leading-7 text-base-content/60">
        Keep your profile information up to date.
      </p>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <label
              htmlFor="profile-name"
              className="mb-2 block text-sm font-semibold"
            >
              Full name
            </label>

            <input
              id="profile-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={80}
              required
              disabled={saving}
              className="input h-12 w-full rounded-xl"
            />
          </div>

          <div>
            <label
              htmlFor="profile-email"
              className="mb-2 flex items-center gap-2 text-sm font-semibold"
            >
              Email address
              <LockKeyhole size={14} className="text-base-content/50" />
            </label>

            <input
              id="profile-email"
              type="email"
              value={user.email || ""}
              readOnly
              className="input h-12 w-full rounded-xl bg-base-200 text-base-content/70"
            />

            <p className="mt-2 text-xs text-base-content/55">
              Your login email cannot be changed here.
            </p>
          </div>

          <div>
            <label
              htmlFor="profile-phone"
              className="mb-2 block text-sm font-semibold"
            >
              Phone number
            </label>

            <input
              id="profile-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+880..."
              autoComplete="tel"
              maxLength={25}
              disabled={saving}
              className="input h-12 w-full rounded-xl"
            />
          </div>

          <div>
            <label
              htmlFor="profile-image"
              className="mb-2 block text-sm font-semibold"
            >
              Profile photo URL
            </label>

            <input
              id="profile-image"
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
              maxLength={2048}
              disabled={saving}
              className="input h-12 w-full rounded-xl"
            />

            <p className="mt-2 text-xs leading-5 text-base-content/55">
              Use a direct HTTPS image link. Leave empty to display your
              initials.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="profile-bio"
            className="mb-2 block text-sm font-semibold"
          >
            About you
          </label>

          <textarea
            id="profile-bio"
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Tell us a little about yourself..."
            maxLength={500}
            rows={5}
            disabled={saving}
            className="textarea min-h-32 w-full resize-y rounded-xl leading-7"
          />

          <p className="mt-2 text-right text-xs text-base-content/55">
            {form.bio.length}/500 characters
          </p>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-base-300 pt-6 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={handleReset}
            disabled={saving || !hasChanges}
            className="btn btn-outline rounded-xl"
          >
            <RotateCcw size={17} />
            Reset
          </button>

          <button
            type="submit"
            disabled={saving || !hasChanges}
            className="btn btn-primary min-h-12 rounded-xl px-6"
          >
            {saving ? (
              <LoaderCircle
                size={19}
                className="animate-spin motion-reduce:animate-none"
              />
            ) : (
              <Save size={18} />
            )}

            {saving ? "Saving changes..." : "Save changes"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ProfileForm;
