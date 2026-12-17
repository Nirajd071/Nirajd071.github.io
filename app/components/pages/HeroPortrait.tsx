import Image from "next/image";

export default function HeroPortrait() {
  return (
    <div className="relative flex items-center justify-center xl:justify-end mt-10 xl:mt-0 w-full xl:w-auto select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-4 rounded-full bg-gradient-to-tr from-primary-color/25 via-emerald-400/10 to-sky-400/15 blur-3xl dark:opacity-95 opacity-60"
      />
      <div className="relative w-[260px] sm:w-[300px] xl:w-[340px]">
        <Image
          src="/images/niraj-hero-cutout.png"
          alt="Niraj Kumar Das illustration portrait"
          width={615}
          height={839}
          priority
          className="relative z-10 w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>
    </div>
  );
}
