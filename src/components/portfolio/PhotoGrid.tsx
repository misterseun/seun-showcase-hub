import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import about4 from "@/assets/about-4.jpg";
import about5 from "@/assets/about-5.jpg";
import about6 from "@/assets/about-6.jpg";

const frames = [
  { src: about1, caption: "Portrait · Ibadan", tilt: "-rotate-2", span: "sm:col-span-2 sm:row-span-2" },
  { src: about2, caption: "Rooftop, Lagos", tilt: "rotate-1", span: "" },
  { src: about3, caption: "Where the work happens", tilt: "-rotate-1", span: "" },
  { src: about4, caption: "On stage · JCI", tilt: "rotate-2", span: "sm:col-span-2" },
  { src: about5, caption: "Old Trafford dreams", tilt: "-rotate-2", span: "" },
  { src: about6, caption: "Afrobeats night", tilt: "rotate-1", span: "" },
];

export function PhotoGrid() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          Off the clock
        </div>
        <h2
          data-reveal
          data-reveal-delay="80"
          className="mt-4 text-4xl sm:text-5xl font-medium leading-[1.05] text-balance max-w-3xl"
        >
          A few frames from <span className="italic text-primary">my life.</span>
        </h2>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-4 sm:gap-6">
          {frames.map((f, i) => (
            <figure
              key={i}
              data-reveal
              data-reveal-delay={`${i * 80}`}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-sm hover:shadow-xl transition-all duration-500 ${f.span} ${f.tilt} hover:rotate-0 hover:scale-[1.02]`}
            >
              <img
                src={f.src}
                alt={f.caption}
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 text-xs text-white opacity-0 group-hover:opacity-100 transition">
                {f.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
