"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, type Locale } from "@/lib/i18n";

const text: Record<Locale, { msg: string; cta: string }> = {
  it: { msg: "Natale e Capodanno a Milano: fiori ogni giorno dalle 8 alle 20, ordini fino alle 20:00", cta: "Scopri i bouquet natalizi" },
  en: { msg: "Christmas & New Year in Milan: flowers every day 8am–8pm, order until 8pm", cta: "See festive bouquets" },
  de: { msg: "Weihnachten & Silvester in Mailand: Blumen täglich 8–20 Uhr, Bestellung bis 20 Uhr", cta: "Festliche Sträuße ansehen" },
  es: { msg: "Navidad y Fin de Año en Milán: flores todos los días de 8 a 20, pedidos hasta las 20:00", cta: "Ver ramos navideños" },
  fr: { msg: "Noël et Nouvel An à Milan : fleurs tous les jours de 8h à 20h, commande jusqu'à 20h", cta: "Voir les bouquets de fête" },
  ru: { msg: "Рождество и Новый год в Милане: цветы каждый день с 8 до 20, заказ до 20:00", cta: "Новогодние букеты" },
};

export default function FestiveBar() {
  const locale = localeFromPath(usePathname());
  const t = text[locale];
  const href = locale === "it" ? "/bouquet" : `/${locale}/bouquet`;
  return (
    <div className="festive-bar" role="region" aria-label="Natale e Capodanno">
      <p>
        <span aria-hidden="true">✦</span> {t.msg}{" "}
        <Link href={href}>{t.cta} →</Link>
      </p>
    </div>
  );
}
