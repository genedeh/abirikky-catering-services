export default function BlogLoading() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden pt-nav-h">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-48 h-96 w-96 rounded-full bg-gold-500/[0.08] blur-[110px]"
      />
      <section
        role="status"
        aria-label="Loading stories"
        className="mx-auto w-full max-w-container px-container-x py-14 sm:py-20 lg:py-24"
      >
        <div className="grid animate-pulse gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] md:items-end">
          <div>
            <div className="h-5 w-44 rounded-full bg-gold-500/20" />
            <div className="mt-5 h-20 max-w-3xl rounded-xl bg-white/10" />
          </div>
          <div className="h-16 max-w-lg rounded-xl bg-white/[0.06] md:justify-self-end" />
        </div>

        <div className="mt-9 h-12 max-w-lg animate-pulse rounded-xl bg-white/[0.055]" />

        <div className="mt-12 grid animate-pulse gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-center">
          <div className="relative aspect-[4/3]">
            <div className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/30" />
            <div className="absolute bottom-[8%] left-0 right-[8%] top-0 rounded-md bg-white/10" />
          </div>
          <div className="space-y-5">
            <div className="h-4 w-48 rounded-full bg-gold-500/20" />
            <div className="h-12 max-w-xl rounded-lg bg-white/10" />
            <div className="h-24 max-w-lg rounded-lg bg-white/[0.06]" />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="animate-pulse">
              <div className="relative aspect-[4/3]">
                <div className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/20" />
                <div className="absolute bottom-[8%] left-0 right-[8%] top-0 rounded-md bg-white/10" />
              </div>
              <div className="mt-5 h-4 w-40 rounded-full bg-white/10" />
              <div className="mt-3 h-8 rounded-lg bg-white/10" />
              <div className="mt-3 h-16 rounded-lg bg-white/[0.06]" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
