import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type ChapterProps = {
  id: string;
  number: string;
  title: React.ReactNode;
  lede?: string;
  className?: string;
  children: React.ReactNode;
};

export function Chapter({ id, number, title, lede, className, children }: ChapterProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      className={cn("relative px-6 py-28 outline-none sm:px-10 sm:py-40", className)}
    >
      <Reveal className="mx-auto mb-16 max-w-3xl text-center sm:mb-24">
        <p className="mb-5 font-script text-xl text-blush italic">{number}</p>
        <h2 id={`${id}-title`} className="font-display text-4xl leading-[1.1] text-balance sm:text-6xl">
          {title}
        </h2>
        {lede && <p className="mx-auto mt-6 max-w-md leading-relaxed text-pretty text-cream/75">{lede}</p>}
      </Reveal>
      {children}
    </section>
  );
}
