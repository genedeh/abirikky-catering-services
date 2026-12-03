export default function BlogDetailLoading() {
  return (
    <main id="main-content" className="relative min-h-screen pt-nav-h">
      <article className="mx-auto w-full max-w-container px-container-x py-12 sm:py-16 lg:py-20">
        <div className="mb-7 h-5 w-28 animate-pulse rounded-full bg-white/10" />

        <div className="grid animate-pulse gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(21rem,0.86fr)] lg:items-center">
          <div className="space-y-5">
            <div className="h-4 w-44 rounded-full bg-gold-500/20" />
            <div className="h-20 max-w-2xl rounded-lg bg-white/10" />
            <div className="h-24 max-w-xl rounded-lg bg-white/[0.06]" />
          </div>
          <div className="relative aspect-[4/3]">
            <div className="absolute bottom-[2%] right-0 top-[14%] w-[80%] rounded-sm bg-gold-500/35" />
            <div className="absolute bottom-[8%] left-0 right-[8%] top-0 rounded-md bg-white/10" />
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="animate-pulse space-y-5">
            <div className="h-5 max-w-3xl rounded-full bg-white/10" />
            <div className="h-5 max-w-2xl rounded-full bg-white/10" />
            <div className="h-32 max-w-3xl rounded-lg bg-white/[0.06]" />
          </div>
          <aside className="hidden animate-pulse self-start lg:sticky lg:top-24 lg:block">
            <div className="h-8 w-48 rounded-lg bg-white/10" />
            <div className="mt-6 aspect-[16/10] rounded-md bg-white/10" />
            <div className="mt-4 h-6 rounded-lg bg-white/10" />
          </aside>
        </div>
      </article>
    </main>
  );
}
