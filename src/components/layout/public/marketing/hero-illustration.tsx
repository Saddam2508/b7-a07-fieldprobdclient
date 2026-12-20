import {
  ArrowRight,
  BadgeCheck,
  Check,
  House,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export default function HeroIllustration() {
  return (
    <div
      role="img"
      aria-label="Illustration of finding and organizing a home service"
      className="relative mx-auto flex min-h-[330px] w-full max-w-[480px] items-center justify-center sm:min-h-[390px]"
    >
      <div className="absolute size-[17rem] rounded-full border border-white/10 sm:size-[21rem]" />
      <div className="absolute size-[13rem] rounded-full border border-white/10 sm:size-[16rem]" />
      <div className="absolute right-8 top-8 size-20 rounded-full bg-sky-400/20 blur-2xl sm:right-12 sm:top-10" />
      <div className="relative w-full max-w-[370px] rounded-[1.75rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/25 backdrop-blur sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-sky-300 text-slate-950">
              <House aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">FieldProBD</p>
              <p className="mt-0.5 text-xs text-slate-300">
                Services, more organized
              </p>
            </div>
          </div>
          <Sparkles aria-hidden="true" className="size-5 text-sky-200" />
        </div>
        <div className="space-y-3 py-4">
          <div className="rounded-2xl bg-white p-4 text-slate-900">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                <Wrench aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Find a service</p>
                <p className="mt-1 text-xs text-slate-500">
                  Browse current professional listings
                </p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="ml-auto size-4 text-sky-800"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-3">
              <BadgeCheck aria-hidden="true" className="size-5 text-sky-200" />
              <p className="mt-3 text-xs font-semibold text-white">
                Credential review
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-3">
              <MapPin aria-hidden="true" className="size-5 text-sky-200" />
              <p className="mt-3 text-xs font-semibold text-white">
                Local service details
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-sky-300/10 px-3 py-2.5 text-xs font-medium text-sky-100">
          <Check aria-hidden="true" className="size-4 shrink-0" />
          From service discovery to booking updates
        </div>
      </div>
      <div className="absolute -bottom-1 left-0 flex items-center gap-2 rounded-xl border border-white/10 bg-[#132b40] px-3 py-2.5 text-xs font-medium text-white shadow-xl sm:-left-3">
        <ShieldCheck aria-hidden="true" className="size-4 text-sky-300" />
        Built around reviewed providers
      </div>
    </div>
  );
}
