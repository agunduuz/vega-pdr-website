import { Clock3, Camera, ShieldCheck } from "lucide-react";

const SIGNALS = [
  { icon: Camera, title: "Ücretsiz ekspertiz", detail: "Fotoğrafla 15 dk'da ön fiyat" },
  { icon: Clock3, title: "Süre hasara göre değişir", detail: "Boyut, yer ve derinlik belirler" },
  { icon: ShieldCheck, title: "Orijinal boya korunur", detail: "Boyasız onarımda" },
];

/** Hero'nun hemen altında öne çıkan üç bilgi. */
export default function TrustStrip() {
  return (
    <section className="border-b border-primary-500/10 bg-white" aria-label="Öne çıkan bilgiler">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden px-4 sm:grid-cols-3 md:px-10">
        {SIGNALS.map(({ icon: Icon, title, detail }) => (
          <div
            key={title}
            className="group flex items-start gap-3 py-5 md:py-7 md:pr-6"
          >
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent-dark transition-colors group-hover:bg-accent group-hover:text-primary-500">
              <Icon className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-primary-500">{title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-custom">
                {detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
