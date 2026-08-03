import { useEffect, useState } from "react";
import { Share2, Link2, Check, MessageCircle, Send, Facebook, Linkedin } from "lucide-react";

const shareTitle = "السيرة الذاتية — اللواء / هادي محمد زكريا مرسي";
const shareText =
  "لواء شرطة بالمعاش — 28 عامًا من الخبرة بوزارة الداخلية المصرية في البحث الجنائي والقيادة الأمنية.";

export function ShareBar() {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
    setCanNativeShare(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  const e = encodeURIComponent;
  const links = [
    {
      label: "واتساب",
      icon: MessageCircle,
      href: `https://wa.me/?text=${e(`${shareTitle}\n${url}`)}`,
    },
    { label: "تليجرام", icon: Send, href: `https://t.me/share/url?url=${e(url)}&text=${e(shareTitle)}` },
    { label: "فيسبوك", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${e(url)}` },
    {
      label: "لينكدإن",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}`,
    },
  ];

  const nativeShare = async () => {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url });
    } catch {
      /* المستخدم ألغى المشاركة */
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* تعذر النسخ */
    }
  };

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
      {canNativeShare && (
        <button
          onClick={nativeShare}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition hover:opacity-90"
        >
          <Share2 className="h-4 w-4" /> مشاركة السيرة الذاتية
        </button>
      )}
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`مشاركة عبر ${l.label}`}
          title={`مشاركة عبر ${l.label}`}
          className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3.5 py-2 text-sm text-primary-foreground/85 transition hover:border-accent hover:text-accent"
        >
          <l.icon className="h-4 w-4" /> {l.label}
        </a>
      ))}
      <button
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3.5 py-2 text-sm text-primary-foreground/85 transition hover:border-accent hover:text-accent"
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        {copied ? "تم نسخ الرابط" : "نسخ الرابط"}
      </button>
    </div>
  );
}
