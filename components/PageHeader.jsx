export default function PageHeader({ title, description, children }) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 max-lg:pr-16">
      <div>
        <h1 className="text-2xl font-bold text-gray-100">{title}</h1>
        {description && <p className="mt-1 text-sm text-gray-400">{description}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </header>
  );
}
