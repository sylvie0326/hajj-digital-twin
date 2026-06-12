import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Brain,
  Cpu,
  DatabaseZap,
  Eye,
  Layers,
  Network,
  RadioTower,
  Route,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { FeatureCard } from "@/components/landing/FeatureCard";
import { LandingHero } from "@/components/landing/LandingHero";

export default function Home() {
  const benefits = [
    { title: "من الاستجابة إلى التنبؤ", icon: TrendingUp },
    { title: "تقليل مخاطر التكدس", icon: ShieldCheck },
    { title: "تحسين تجربة ضيوف الرحمن", icon: Users },
    { title: "دعم مستهدفات رؤية السعودية 2030", icon: BadgeCheck },
    { title: "رفع كفاءة القرار التشغيلي", icon: Cpu },
  ];

  const demoSignals = [
    { title: "الخريطة الحية", icon: Eye },
    { title: "التنبيهات التنبؤية", icon: Sparkles },
    { title: "التوصيات الذكية", icon: Brain },
    { title: "المسارات التشغيلية", icon: Route },
    { title: "نمذجة تدفق الحشود", icon: Network },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <LandingHero />

      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div className="text-right">
            <p className="mb-3 inline-flex rounded-lg bg-red-50 px-3 py-1 text-sm font-bold text-red-700 ring-1 ring-red-100">
              المشكلة الحالية
            </p>
            <h2 className="text-3xl font-black text-slate-950">
              الملايين يتحركون في توقيت واحد داخل مواقع حساسة
            </h2>
            <p className="mt-5 text-lg leading-9 text-slate-600">
              تتحرك أعداد ضخمة من ضيوف الرحمن في منى، الجمرات، الحرم، عرفات،
              ومزدلفة ضمن نوافذ زمنية قصيرة. كثير من التدخلات التشغيلية تبدأ
              بعد ظهور الازدحام، مما يجعل القرار الميداني متأخراً عن سرعة
              التغير في الكثافة والتدفق.
            </p>
          </div>

          <div className="text-right">
            <p className="mb-3 inline-flex rounded-lg bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
              الحل الذكي
            </p>
            <h2 className="text-3xl font-black text-slate-950">
              منصة تتنبأ بالخطر قبل أن يتحول إلى ازدحام
            </h2>
            <p className="mt-5 text-lg leading-9 text-slate-600">
              تنشئ المنصة توأماً رقمياً حياً للمشاعر المقدسة، وتقرأ كثافة
              الحشود وسرعة الحركة واتجاهات التدفق، ثم تتنبأ بنقاط التكدس قبل
              حدوثها وتقترح إجراءات تشغيلية قابلة للتطبيق فوراً.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl text-right">
            <p className="mb-3 inline-flex rounded-lg bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700 ring-1 ring-amber-100">
              كيف يعمل النظام؟
            </p>
            <h2 className="text-3xl font-black text-slate-950">
              أربع طبقات تقنية تتحول إلى قرار تشغيلي مبكر
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <FeatureCard
              icon={RadioTower}
              title="جمع البيانات الحية"
              description="استقبال قراءات لحظية من الحساسات والبلاغات والمصادر الميدانية ضمن نموذج موحد."
            />
            <FeatureCard
              icon={DatabaseZap}
              title="تحليل الكثافة والتدفق"
              description="قياس الكثافة وسرعة الحركة واتجاهاتها لاكتشاف التغيرات غير الطبيعية مبكراً."
            />
            <FeatureCard
              icon={Layers}
              title="التوأم الرقمي"
              description="تمثيل حي للمواقع والمسارات يوضح الحالة التشغيلية ويجرب أثر القرارات قبل تنفيذها."
            />
            <FeatureCard
              icon={Brain}
              title="الذكاء الاصطناعي التنبؤي"
              description="نماذج تتوقع احتمالية التكدس وتقترح تحويلات وتشغيل موارد تمنع الخطر قبل ظهوره."
            />
          </div>
        </div>
      </section>

      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="text-right">
              <p className="mb-3 inline-flex rounded-lg bg-amber-300 px-3 py-1 text-sm font-bold text-emerald-950">
                القيمة المضافة
              </p>
              <h2 className="text-3xl font-black">
                من المراقبة إلى منظومة قرار تنبؤية
              </h2>
              <p className="mt-5 text-lg leading-9 text-emerald-50">
                الهدف ليس عرض أرقام فقط، بل تمكين فرق العمليات من اتخاذ قرار
                موجه قبل أن يصبح التكدس خطراً على السلامة والانسيابية.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-lg border border-white/10 bg-white/[0.08] p-5 text-right backdrop-blur"
                >
                  <Icon aria-hidden className="mb-4 h-6 w-6 text-amber-300" />
                  <h3 className="font-bold">{title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="text-right">
              <p className="mb-3 inline-flex rounded-lg bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
                نموذج أولي قابل للتوسع
              </p>
              <h2 className="text-3xl font-black text-slate-950">
                بيانات محاكاة اليوم وتكامل ميداني غداً
              </h2>
              <p className="mt-5 text-lg leading-9 text-slate-600">
                يستخدم النموذج الأولي بيانات محاكاة واقعية لعرض التجربة
                التشغيلية كاملة. ويمكن لاحقاً ربطه بالكاميرات، حساسات إنترنت
                الأشياء، بيانات الاتصالات، والبلاغات الميدانية لبناء توأم رقمي
                أكثر دقة واتساعاً.
              </p>
              <Link
                href="/dashboard"
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-800 px-6 font-bold text-white transition hover:bg-emerald-700"
              >
                <span>عرض لوحة التحكم</span>
                <ArrowLeft aria-hidden className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid gap-4">
              {demoSignals.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 text-right shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-950 text-amber-300">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <strong className="text-slate-950">{title}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
