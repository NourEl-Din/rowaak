import Link from "next/link";

// Mobile screens: full screen on a phone, a phone-sized frame on a laptop (for demos).
export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] md:min-h-screen md:bg-sand-300 md:flex md:items-center md:justify-center md:py-xl md:gap-2xl">
      <div className="hidden md:flex flex-col gap-md items-start self-start pt-2xl w-48">
        <Link href="/" className="flex items-center gap-sm text-primary font-label text-label-md hover:underline">
          <span className="material-symbols-outlined">arrow_forward</span>
          فهرس الديمو
        </Link>
        <Link href="/console" className="flex items-center gap-sm text-primary font-label text-label-md hover:underline">
          <span className="material-symbols-outlined">dashboard</span>
          لوحة التحكم
        </Link>
      </div>
      <div className="md:w-[390px] md:h-[844px] md:rounded-[44px] md:border-[10px] md:border-primary-700 md:shadow-[0_24px_60px_rgba(15,59,60,.35)] md:overflow-hidden md:[transform:translateZ(0)] bg-surface">
        <div className="md:h-full md:overflow-y-auto md:overscroll-contain">{children}</div>
      </div>
      <div className="hidden md:block w-48" />
    </div>
  );
}
