const ContentPage = ({ title, description, children }) => {
  return (
    <section className="site-container py-16 sm:py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border border-base-300 bg-white p-7 sm:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 leading-8 text-slate-600">{description}</p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
};

export default ContentPage;
