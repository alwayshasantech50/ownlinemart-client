"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus, FolderOpen, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

const AdminCategories = () => {
  const reduceMotion = useReducedMotion();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [reload, setReload] = useState(0);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    let ignore = false;

    const loadCategories = async () => {
      try {
        const data = await apiFetch("/api/categories/admin");

        if (!ignore) {
          setCategories(data.categories);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      ignore = true;
    };
  }, [reload]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setReload((previous) => previous + 1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (busy) return;

    setBusy("create");

    try {
      const data = await apiFetch("/api/categories/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setCategories((previous) =>
        [...previous, data.category].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      );

      setForm({
        name: "",
        description: "",
      });

      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy("");
    }
  };

  const handleStatus = async (category) => {
    if (busy) return;

    setBusy(category._id);

    try {
      const data = await apiFetch(
        `/api/categories/admin/${category._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            active: !category.active,
          }),
        },
      );

      setCategories((previous) =>
        previous.map((item) =>
          item._id === category._id ? data.category : item,
        ),
      );

      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy("");
    }
  };

  const activeCount = categories.filter((category) => category.active).length;

  const statistics = [
    {
      label: "Total categories",
      value: categories.length,
      color: "text-violet-700",
    },
    {
      label: "Active categories",
      value: activeCount,
      color: "text-emerald-700",
    },
    {
      label: "Inactive categories",
      value: categories.length - activeCount,
      color: "text-amber-700",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span
          role="status"
          aria-label="Loading categories"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8">
        <p role="alert" className="text-error">
          {error}
        </p>

        <button onClick={handleRetry} className="btn btn-primary mt-5">
          <RefreshCw size={17} />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Product categories
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Organize digital products and manage available categories.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {statistics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: reduceMotion ? 0 : index * 0.07,
            }}
            className="rounded-2xl border border-base-300 bg-base-100 p-6"
          >
            <p className="text-sm text-slate-500">{item.label}</p>

            <p className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-violet-100 text-primary">
              <Plus size={23} />
            </div>

            <h2 className="text-lg font-bold">Add category</h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">
                Category name
              </span>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                minLength={3}
                maxLength={60}
                placeholder="e.g. Fonts"
                required
                className="input w-full"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold">
                Description
              </span>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                minLength={10}
                maxLength={250}
                rows={4}
                placeholder="Describe this product category..."
                required
                className="textarea w-full"
              />
            </label>

            <button
              type="submit"
              disabled={Boolean(busy)}
              className="btn btn-primary w-full"
            >
              {busy === "create" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <Plus size={18} />
              )}
              Create category
            </button>
          </form>
        </div>

        <div className="min-w-0 rounded-2xl border border-base-300 bg-base-100">
          <div className="flex items-center gap-3 border-b border-base-300 p-6">
            <FolderOpen size={22} className="text-primary" />

            <h2 className="text-lg font-bold">All categories</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr key={category._id}>
                    <td>
                      <p className="font-semibold">{category.name}</p>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
                        {category.description}
                      </p>
                    </td>

                    <td>
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          category.active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {category.active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        disabled={Boolean(busy)}
                        onClick={() => handleStatus(category)}
                        className={`btn btn-sm btn-outline ${
                          category.active ? "btn-error" : "btn-success"
                        }`}
                      >
                        {busy === category._id ? (
                          <span className="loading loading-spinner loading-xs" />
                        ) : category.active ? (
                          "Deactivate"
                        ) : (
                          "Activate"
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {categories.length === 0 && (
            <div className="p-10 text-center text-sm text-slate-500">
              No categories have been created.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCategories;
