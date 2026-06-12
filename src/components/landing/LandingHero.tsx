import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, PlayCircle } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative isolate flex min-h-[82vh] items-center overflow-hidden bg-emerald-950 text-white">
      <Image
        src="/assets/hero-digital-twin.png"
        alt="تصور رقمي لمنصة إدارة الحشود"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.30),rgba(2,6,23,0.78)_46%,rgba(5,46,22,0.92))]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-24 sm:px-8 lg:px-10">
        <nav className="absolute right-5 top-6 flex items-center gap-3 rounded-lg border border-white/[0.15] bg-white/10 px-4 py-3 text-sm text-emerald-50 shadow-2xl shadow-black/20 backdrop-blur-md sm:right-8 lg:right-10">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.85)]" />
          <span>التوأم الرقمي الذكي</span>
        </nav>

        <div className="max-w-3xl pt-10 text-right">
          <p className="mb-5 inline-flex rounded-lg border border-amber-200/30 bg-amber-200/10 px-4 py-2 text-sm font-medium text-amber-100">
            منصة تنبؤية لدعم القرار التشغيلي
          </p>
          <h1 className="text-4xl font-black leading-[1.25] text-white sm:text-5xl lg:text-6xl">
            التوأم الرقمي الذكي لإدارة حشود المشاعر
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-10 text-emerald-50">
            منصة تنبؤية لإدارة الحشود في المشاعر المقدسة باستخدام التوأم
            الرقمي والذكاء الاصطناعي
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-amber-300 px-6 font-bold text-emerald-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-200"
            >
              <span>عرض لوحة التحكم</span>
              <ArrowLeft aria-hidden className="h-5 w-5" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 font-bold text-white backdrop-blur-md transition hover:bg-white/[0.15]"
            >
              <PlayCircle aria-hidden className="h-5 w-5" />
              <span>كيف يعمل النظام؟</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
