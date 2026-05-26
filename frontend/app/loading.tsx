export default function Loading() {
  return (
    <div className="shell py-8">
      <div className="animate-pulse space-y-6">
        <div className="h-56 rounded-[32px] bg-white shadow-soft" />
        <div className="h-10 w-48 rounded-full bg-white shadow-soft" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="h-64 rounded-[26px] bg-white shadow-soft" />
          <div className="h-64 rounded-[26px] bg-white shadow-soft" />
          <div className="h-64 rounded-[26px] bg-white shadow-soft" />
        </div>
      </div>
    </div>
  );
}

