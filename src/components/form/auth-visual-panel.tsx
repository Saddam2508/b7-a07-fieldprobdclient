import Image from "next/image";

interface AuthVisualPanelProps {
  heading: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export default function AuthVisualPanel({
  heading,
  description,
  imageSrc,
  imageAlt,
}: AuthVisualPanelProps) {
  return (
    <aside className="relative hidden min-h-svh overflow-hidden border-l border-sky-100 bg-gradient-to-br from-sky-50 via-cyan-50 to-white px-6 py-10 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 md:flex md:items-center md:justify-center lg:px-10 xl:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-800/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-teal-200/30 blur-3xl dark:bg-teal-800/20"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col justify-center">
        <div className="mx-auto w-full max-w-xl">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-sky-800 dark:text-sky-300">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-teal-500 ring-4 ring-teal-500/15"
            />
            FieldProBD home services
          </div>
          <h2
            id="auth-visual-heading"
            className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white lg:text-4xl"
          >
            {heading}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 dark:text-slate-300 lg:text-lg">
            {description}
          </p>
        </div>
        <div className="relative mx-auto mt-5 aspect-[1.22/1] w-full max-w-xl">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            unoptimized
            sizes="(max-width: 1023px) 50vw, 55vw"
            className="object-contain"
          />
        </div>
      </div>
    </aside>
  );
}
