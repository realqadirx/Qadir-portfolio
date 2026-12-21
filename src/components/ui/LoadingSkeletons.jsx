import { memo } from "react";
import Skeleton, { MediaSkeleton, SkeletonCard, TextSkeleton } from "./Skeleton";
import { sectionClass } from "./styles";

export const NavbarSkeleton = memo(function NavbarSkeleton() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-0 md:pt-4 lg:px-4 lg:pt-4">
      <div className="mx-auto flex min-h-[68px] w-full max-w-5xl items-center justify-between overflow-hidden rounded-[28px] border border-white/[0.08] bg-black/40 px-[14px] py-3 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:h-[92px] md:w-[calc(100%_-_48px)] md:max-w-[900px] md:rounded-[48px] md:px-6 md:py-[18px] lg:min-h-[88px] lg:w-full lg:max-w-5xl lg:px-8 lg:py-3">
        <Skeleton className="h-5 w-32 md:h-7 md:w-40 lg:h-5 lg:w-28" />
        <div className="hidden items-center gap-3 lg:flex">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-9 w-20 rounded-full" />
          ))}
        </div>
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4">
          <Skeleton className="h-11 w-11 rounded-full min-[360px]:h-[52px] min-[360px]:w-[52px] md:h-16 md:w-16 lg:hidden" />
          <Skeleton className="h-11 w-24 rounded-full min-[360px]:h-12 min-[360px]:w-32 md:h-16 md:w-40 lg:h-14 lg:w-32" />
        </div>
      </div>
    </header>
  );
});

export const HeroSkeleton = memo(function HeroSkeleton() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#010511] px-6 pt-20 text-white md:pt-28 lg:min-h-0 lg:pt-28 lg:pb-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_0%_38%,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_96%_58%,rgba(124,58,237,0.1),transparent_42%),linear-gradient(180deg,#020817_0%,#010511_54%,#03020e_100%)]" />
      <div className="mx-auto grid min-h-[calc(100vh-96px)] w-full max-w-[1400px] grid-cols-1 items-start gap-x-12 gap-y-6 px-0 py-4 [align-content:start] lg:max-w-7xl lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-7 lg:py-0 lg:[align-content:center] xl:px-8">
        <div className="flex min-w-0 flex-col items-center gap-5 text-center lg:col-start-1 lg:row-start-1 lg:translate-y-4 lg:items-start lg:text-left">
          <Skeleton className="h-8 w-56 rounded-full" />
          <Skeleton className="h-6 w-24" />
          <div className="grid w-full max-w-[520px] gap-3 lg:max-w-none">
            <Skeleton className="mx-auto h-16 w-[82%] lg:mx-0 lg:h-20" />
            <Skeleton className="mx-auto h-16 w-[74%] lg:mx-0 lg:h-20" />
          </div>
          <Skeleton className="h-10 w-64" />
          <TextSkeleton className="w-full max-w-[620px]" lines={3} />
        </div>

        <div className="order-3 flex min-w-0 flex-col items-stretch gap-4 lg:order-none lg:col-start-1 lg:row-start-2 lg:w-auto lg:translate-y-1 lg:items-start">
          <div className="flex w-full max-w-[760px] flex-col items-stretch gap-3 md:flex-row md:justify-center lg:max-w-none lg:justify-start">
            <Skeleton className="h-10 rounded-xl sm:h-12 md:w-36" />
            <Skeleton className="h-10 rounded-xl sm:h-12 md:w-44" />
            <Skeleton className="h-10 rounded-xl sm:h-12 md:w-36" />
          </div>
          <div className="flex justify-center gap-3 lg:justify-start">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-12 w-12 rounded-full" />
          </div>
        </div>

        <div className="relative order-2 mx-auto w-full max-w-[560px] min-w-0 justify-self-center lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:ml-auto lg:max-w-[620px] xl:max-w-[650px]">
          <MediaSkeleton className="rounded-[1.5rem] border-cyan-300/25 shadow-[0_38px_110px_rgba(0,0,0,0.42),0_0_70px_rgba(34,211,238,0.16)] lg:aspect-[6/5] lg:rounded-[2.25rem]" />
        </div>
      </div>
    </section>
  );
});

export const SectionBlockSkeleton = memo(function SectionBlockSkeleton({ type = "cards" }) {
  const cardCount = type === "contact" ? 3 : type === "achievements" ? 4 : 3;

  return (
    <section className={`${sectionClass} py-14 md:py-20 lg:py-24`}>
      <div className="mx-auto mb-8 max-w-[340px] text-center md:mb-12 md:max-w-3xl">
        <Skeleton className="mx-auto mb-4 h-8 w-32 rounded-full" />
        <Skeleton className="mx-auto h-10 w-4/5 md:h-14 md:w-2/3" />
        <TextSkeleton className="mx-auto mt-4 max-w-[520px]" lines={2} />
      </div>

      {type === "about" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          <SkeletonCard className="p-0">
            <MediaSkeleton className="aspect-[4/3] rounded-[1.25rem] md:aspect-[5/4] md:rounded-[2rem]" />
            <div className="grid grid-cols-2 gap-0 border-t border-white/10 p-4 sm:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="grid justify-items-center gap-2 p-2">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-7 w-14" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
          </SkeletonCard>
          <div className="grid gap-4">
            <TextSkeleton lines={5} />
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonCard key={index} className="min-h-[92px]" />
            ))}
          </div>
        </div>
      )}

      {type !== "about" && (
        <div className={`grid gap-4 ${type === "projects" ? "grid-flow-col auto-cols-[minmax(280px,340px)] overflow-hidden md:grid-flow-col md:auto-cols-[calc((100vw-72px)/2)] lg:grid-flow-row lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
          {Array.from({ length: cardCount }, (_, index) => (
            <SkeletonCard key={index} className={type === "projects" ? "min-h-[350px] md:min-h-[620px] lg:min-h-[570px]" : "min-h-[180px]"} />
          ))}
        </div>
      )}
    </section>
  );
});

export const PageSkeleton = memo(function PageSkeleton() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#06070d] font-sans text-white antialiased">
      <NavbarSkeleton />
      <HeroSkeleton />
      <SectionBlockSkeleton type="about" />
      <SectionBlockSkeleton />
      <SectionBlockSkeleton />
      <SectionBlockSkeleton type="projects" />
      <SectionBlockSkeleton />
      <SectionBlockSkeleton type="achievements" />
      <SectionBlockSkeleton type="contact" />
    </main>
  );
});
