export default function ServicesLoading() {
  return (
    <section
      id="services"
      aria-label="Loading available services"
      aria-busy="true"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-10 max-w-md animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-3 h-5 max-w-xl animate-pulse rounded bg-slate-100" />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["first", "second", "third"].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-2xl border border-slate-100 bg-slate-50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
