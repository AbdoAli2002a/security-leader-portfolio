import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/hady-portrait.jpeg.asset.json";
import { ShareBar } from "@/components/ShareBar";

import {
  Phone,
  Mail,
  MapPin,
  Award,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Languages,
  BadgeCheck,
  Target,
  CalendarDays,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "اللواء هادي زكريا الخطيب | السيرة الذاتية" },
      {
        name: "description",
        content:
          "السيرة الذاتية للواء شرطة بالمعاش هادي محمد زكريا مرسي، 28 عامًا من الخبرة في البحث الجنائي والقيادات الأمنية وإدارة الأزمات.",
      },
      { property: "og:title", content: "اللواء هادي زكريا الخطيب | السيرة الذاتية" },
      {
        property: "og:description",
        content:
          "خبرة 28 عامًا بوزارة الداخلية المصرية في البحث الجنائي والقيادة الأمنية وإدارة المخاطر.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/12 text-accent">
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
        <span className="h-px flex-1 bg-border" />
      </div>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-foreground">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const skills = [
  "القيادة التنفيذية والإدارة",
  "إدارة الأزمات واتخاذ القرار",
  "إدارة المخاطر",
  "التحقيق والبحث الجنائي",
  "العلاقات الحكومية والتنسيق",
  "التواصل الفعال مع المواطنين",
  "إعداد التقارير الإدارية والأمنية",
  "Microsoft Office / Word",
  "اللغة الإنجليزية",
];

const courses = [
  "الفرقة التأهيلية لضباط البحث الجنائي",
  "فرقة حراسة المنشآت الهامة",
  "فرقة الإدارة العليا المتقدمة",
  "دورات متعددة من أكاديمية الشرطة",
  "دورات تخصصية أخرى في المجالات الأمنية والإدارية",
];

const highlights = [
  { value: "28", label: "عامًا من الخبرة" },
  { value: "1998", label: "سنة التخرج" },
  { value: "2009 · 2020", label: "تكريم وزير الداخلية" },
];

function Index() {
  return (
    <main dir="rtl" className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,var(--color-accent)/25%,transparent_55%)]" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-14 sm:flex-row sm:items-end">
          <img
            src={portrait.url}
            alt="صورة اللواء هادي محمد زكريا مرسي"
            className="h-44 w-36 rounded-xl border-2 border-accent/60 object-cover shadow-xl"
          />
          <div className="text-center sm:text-right">
            <p className="mb-2 inline-block rounded-full border border-accent/50 px-3 py-1 text-xs tracking-wide text-accent">
              لواء شرطة بالمعاش
            </p>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              اللواء / هادي محمد زكريا مرسي
            </h1>
            <p className="mt-2 text-base text-primary-foreground/75">
              اسم الشهرة: هادي زكريا الخطيب
            </p>
            <p className="mt-1 text-sm text-primary-foreground/60">
              مساعد مدير أمن البحر الأحمر لفرقة الجنوب (سابقًا)
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/80 sm:justify-start">
              <a href="tel:01011112120" className="flex items-center gap-2 hover:text-accent">
                <Phone className="h-4 w-4 text-accent" /> 01011112120
              </a>
              <a
                href="mailto:hadyrock2012@hotmail.com"
                className="flex items-center gap-2 hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" /> hadyrock2012@hotmail.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> القاهرة – البحر الأحمر
              </span>
              <span className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-accent" /> تاريخ الميلاد: 01/01/1977
              </span>
            </div>
            <ShareBar />

          </div>
        </div>
      </header>

      {/* Highlights */}
      <div className="mx-auto -mt-6 grid max-w-5xl grid-cols-1 gap-4 px-6 sm:grid-cols-3">
        {highlights.map((h) => (
          <div
            key={h.label}
            className="rounded-xl border border-border bg-card px-5 py-4 text-center shadow-sm"
          >
            <p className="text-2xl font-bold text-accent">{h.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{h.label}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-10 px-6 lg:grid-cols-[1fr_320px]">
        <div>
          <Section icon={Target} title="الهدف المهني">
            <p className="text-[0.95rem] leading-loose text-muted-foreground">
              لواء شرطة بالمعاش يتمتع بخبرة تمتد لأكثر من 27 عامًا في مجال البحث الجنائي والقيادات
              الأمنية، مع سجل مهني حافل في إدارة الفرق الأمنية، وقيادة العمليات، وتعزيز الأمن
              المجتمعي، والتنسيق مع الجهات الحكومية والخاصة. أسعى إلى توظيف خبراتي في منصب قيادي أو
              استشاري في مجالات الأمن، وإدارة المخاطر، والتحقيقات، والأمن الإداري، أو العلاقات
              الحكومية.
            </p>
          </Section>

          <Section icon={Briefcase} title="الخبرات العملية">
            <div className="space-y-6">
              <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">ضابط مباحث جنائية</h3>
                  <span className="text-sm text-accent">مدة الخدمة: 27 عامًا</span>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">وزارة الداخلية المصرية</p>
                <Bullets
                  items={[
                    "العمل بجميع وحدات البحث الجنائي والتدرج في مختلف المناصب.",
                    "قيادة وإدارة فرق البحث الجنائي والإشراف على الخطط الأمنية.",
                    "إدارة العمليات الأمنية والتعامل مع القضايا الجنائية المختلفة.",
                    "التنسيق مع الجهات الحكومية والخاصة لتحقيق أعلى مستويات الأمن.",
                    "اكتساب خبرة واسعة في القيادة، واتخاذ القرار، وإدارة الأزمات.",
                  ]}
                />
              </article>

              <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">
                    مساعد مدير أمن البحر الأحمر لفرقة الجنوب
                  </h3>
                  <span className="text-sm text-accent">آخر منصب قبل التقاعد</span>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  النطاق الجغرافي: القصير – مرسى علم – شلاتين – حلايب
                </p>
                <Bullets
                  items={[
                    "قيادة ومتابعة الأداء الأمني بالقطاع.",
                    "الإشراف على تنفيذ الخطط الأمنية والتنسيق بين الإدارات المختلفة.",
                    "تعزيز الأمن المجتمعي وتحقيق الاستجابة الفعالة للمواقف الأمنية.",
                    "المشاركة في تأمين مؤتمرات وفعاليات كبرى.",
                  ]}
                />
                <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                  تاريخ التقاعد: حركة تنقلات عام 2026.
                </p>
              </article>
            </div>
          </Section>

          <Section icon={GraduationCap} title="المؤهلات العلمية">
            <Bullets
              items={["ليسانس الحقوق.", "بكالوريوس العلوم الشرطية.", "سنة التخرج: 1998."]}
            />
          </Section>

          <Section icon={ShieldCheck} title="الدورات التدريبية">
            <Bullets items={courses} />
          </Section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <Section icon={BadgeCheck} title="المهارات">
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm text-secondary-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </Section>

          <Section icon={Award} title="التكريمات">
            <Bullets
              items={[
                "تكريم من السيد وزير الداخلية عام 2009.",
                "تكريم من السيد وزير الداخلية عام 2020.",
              ]}
            />
          </Section>

          <Section icon={Languages} title="اللغات">
            <Bullets items={["العربية: اللغة الأم.", "الإنجليزية: جيد جدًا."]} />
          </Section>

          <Section icon={ShieldCheck} title="التراخيص والاستعداد">
            <Bullets
              items={[
                "رخصة قيادة خاصة سارية.",
                "رخصة سارية لحمل سلاح شخصي (طبنجة).",
                "متاح للعمل داخل مصر وخارجها.",
              ]}
            />
          </Section>
        </aside>
      </div>

      <footer className="mx-auto mt-8 max-w-5xl border-t border-border px-6 pt-6 text-center text-sm text-muted-foreground">
        اللواء / هادي محمد زكريا مرسي — السيرة الذاتية
      </footer>
    </main>
  );
}
