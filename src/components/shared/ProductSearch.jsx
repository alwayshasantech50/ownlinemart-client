import Form from "next/form";
import { Search } from "lucide-react";

const ProductSearch = ({ defaultValue = "", category = "" }) => {
  return (
    <Form
      action="/explore-products"
      role="search"
      className="flex flex-col gap-2 rounded-2xl border border-base-300 bg-white p-2 shadow-sm sm:flex-row sm:items-center"
    >
      <div className="flex flex-1 items-center gap-3 px-3">
        <Search
          size={21}
          aria-hidden="true"
          className="shrink-0 text-slate-400"
        />

        <input
          type="search"
          name="search"
          aria-label="Search digital products"
          placeholder="Search templates, UI kits, creators..."
          defaultValue={defaultValue}
          maxLength={100}
          className="min-h-12 w-full min-w-0 bg-transparent text-sm text-base-content placeholder:text-slate-400"
        />
      </div>

      {category && <input type="hidden" name="category" value={category} />}

      <button type="submit" className="btn btn-primary min-h-12 px-7">
        Search
      </button>
    </Form>
  );
};

export default ProductSearch;
