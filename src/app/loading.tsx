export default function Loading() {
  return (
    <main className="min-h-screen bg-canvas px-8 py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <div className="h-16 w-full animate-pulse rounded-xl bg-sunken" />
        <div className="h-16 w-3/4 animate-pulse rounded-xl bg-sunken" />
        <div className="h-5 w-2/3 animate-pulse rounded bg-sunken" />
        <div className="h-12 w-48 animate-pulse rounded-[10px] bg-sunken" />
      </div>
    </main>
  );
}
