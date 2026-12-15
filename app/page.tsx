import TrustStrip from "@/components/TrustStrip";
import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoFaq from "@/components/SeoFaq";
import ReviewsSection from "@/components/ReviewsSection";
import BenefitsSection from "@/components/BenefitsSection";
import { formatEur, getSizePrices } from "@/data/pricing";
import { getWinterProducts } from "@/data/products";

const featuredProducts = [
  {
    name: "Bouquet Eleganza",
    slug: "bouquet-eleganza",
    category: "Bouquet",
    price: 59,
    image:
      "/images/bouquet-eleganza.webp",
    description:
      "Un bouquet elegante e raffinato con fiori freschi selezionati.",
  },
  {
    name: "Rose Rosse Premium",
    slug: "rose-rosse-premium",
    category: "Rose",
    price: 79,
    image:
      "/images/rose-rosse-premium.webp",
    description:
      "Rose rosse premium per anniversari, sorprese romantiche e occasioni speciali.",
  },
  {
    name: "Bouquet Primavera",
    slug: "bouquet-primavera",
    category: "Bouquet",
    price: 49,
    image:
      "/images/bouquet-primavera.webp",
    description:
      "Un bouquet luminoso e colorato, perfetto per regalare un sorriso.",
  },
  {
    name: "Peonie Rosa",
    slug: "peonie-rosa",
    category: "Peonie",
    price: 89,
    image:
      "/images/peonie-rosa.webp",
    description:
      "Peonie delicate e romantiche per un regalo elegante e raffinato.",
  },
  {
    name: "Tulipani Colorati",
    slug: "tulipani-colorati",
    category: "Tulipani",
    price: 54,
    image:
      "/images/tulipani-colorati.webp",
    description:
      "Tulipani colorati e luminosi per portare allegria in ogni occasione.",
  },
  {
    name: "Girasoli Milano",
    slug: "girasoli-milano",
    category: "Girasoli",
    price: 52,
    image:
      "/images/girasoli-milano.webp",
    description:
      "Un bouquet solare di girasoli per un regalo pieno di energia.",
  },
];

const flowerCategories = [
  {
    name: "Rose",
    href: "/fiori/rose",
  },
  {
    name: "Peonie",
    href: "/fiori/peonie",
  },
  {
    name: "Tulipani",
    href: "/fiori/tulipani",
  },
  {
    name: "Girasoli",
    href: "/fiori/girasoli",
  },
  {
    name: "Orchidee",
    href: "/fiori/orchidee",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Consegna Fiori Milano | Bouquet a Domicilio dal 2018" },
  description: "Dal 2018 fiori freschi e bouquet a domicilio a Milano. Ordina rose, peonie e composizioni online: consegna in giornata su richiesta e secondo disponibilità.",
  alternates: {
    canonical: "/",
    languages: languageAlternates("/"),
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#1f1f1f]">
      <Header /><TrustStrip/>

      <section className="mx-auto grid min-h-[82vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-[#8c6f5a]">
            Consegna Fiori Milano
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Fiori freschi consegnati a domicilio a Milano
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-neutral-600">
            Ordina bouquet, rose, peonie, tulipani e composizioni floreali con
            consegna a domicilio a Milano. Scegli i tuoi fiori online e
            sorprendi una persona speciale.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/bouquet"
              className="rounded-full bg-black px-8 py-4 text-center font-semibold text-white transition hover:opacity-80"
            >
              Scopri i bouquet
            </Link>

            <Link
              href="/consegna-fiori-milano"
              className="rounded-full border border-black px-8 py-4 text-center font-semibold transition hover:bg-black hover:text-white"
            >
              Consegna a Milano
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] shadow-xl">
          <Image
            width={1200}
            height={1200}
            priority
            unoptimized
            src="/images/hero-home.webp"
            alt="Bouquet colorato di fiori freschi con consegna a Milano"
            className="aspect-[4/5] h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="absolute inset-x-6 bottom-6 rounded-3xl bg-white/95 p-6 shadow-xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8c6f5a]">
              Consegna a Milano
            </p>

            <p className="mt-2 text-3xl font-bold">
              Fiori per ogni momento speciale
            </p>

            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Bouquet freschi preparati con cura e consegnati direttamente a
              domicilio.
            </p>
          </div>
        </div>
      </section>

      <section className="festive-section py-20" aria-labelledby="natale-title">
        <div className="mx-auto max-w-7xl px-6">
          <p className="festive-eyebrow text-sm font-semibold uppercase tracking-[0.25em]">Natale e Capodanno 2026</p>
          <h2 id="natale-title" className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">Fiori di Natale e Capodanno a Milano</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">Bouquet natalizi, stelle di Natale, amaryllis e centrotavola per le feste. Lavoriamo ogni giorno dalle 8:00 alle 20:00, puoi ordinare fino alle 20:00 e scegliere la fascia di consegna fino alle 23:00. <Link className="underline" href="/blog/fiori-di-natale-milano-cosa-regalare-dicembre">Leggi la guida ai fiori di dicembre</Link>.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {getWinterProducts().map((product) => (
              <article key={product.slug} className="overflow-hidden rounded-3xl border border-[#a31f2d]/15 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/prodotti/${product.slug}`} aria-label={product.name}>
                  <Image width={800} height={600} src={product.image} alt={`${product.name} con consegna a Milano`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </Link>
                <div className="p-5">
                  <h3 className="text-lg font-bold leading-6"><Link href={`/prodotti/${product.slug}`}>{product.name}</Link></h3>
                  <p className="mt-2 text-sm font-semibold text-[#a31f2d]">{`Da ${formatEur(getSizePrices(product.price).Piccolo)}`}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8c6f5a]">
                I nostri fiori
              </p>

              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Fiori scelti per sorprendere
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-600">
                Scopri alcune delle composizioni più richieste con consegna a
                domicilio a Milano.
              </p>
            </div>

            <Link
              href="/bouquet"
              className="inline-flex rounded-full border border-black px-7 py-4 font-semibold transition hover:bg-black hover:text-white"
            >
              Scopri tutti i bouquet
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="group overflow-hidden rounded-[2rem] border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <Image width={1200} height={1200}
                    src={product.image}
                    alt={`${product.name} con consegna a Milano`}
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                   title={`${product.name} - fiori e bouquet a Milano`} />
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8c6f5a]">
                    {product.category}
                  </p>

                  <div className="mt-3 flex items-start justify-between gap-5">
                    <h3 className="text-xl font-bold">{product.name}</h3>

                    <span className="whitespace-nowrap text-lg font-semibold">
                      {`Da ${formatEur(getSizePrices(product.price).Piccolo)}`}
                    </span>
                  </div>

                  <p className="mt-3 leading-7 text-neutral-600">
                    {product.description}
                  </p>

                  <Link
                    href={`/prodotti/${product.slug}`}
                    className="mt-6 block w-full rounded-full bg-black px-5 py-3 text-center font-semibold text-white transition hover:opacity-80"
                  >
                    Scopri il prodotto
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/bouquet"
              className="inline-flex rounded-full bg-black px-9 py-4 font-semibold text-white transition hover:opacity-80"
            >
              Vedi tutti i bouquet
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8c6f5a]">
              Categorie
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Scegli i tuoi fiori preferiti
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {flowerCategories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="rounded-[2rem] border border-black/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <h3 className="text-2xl font-bold">{category.name}</h3>

                <span className="mt-5 inline-block font-semibold">
                  Scopri →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8c6f5a]">Servizi a Milano</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">Consegna fiori per ogni esigenza</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">Scopri le pagine dedicate alla consegna in giornata, agli ordini online H24, alle richieste urgenti e alla copertura di Milano e provincia.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/servizi/consegna-fiori-in-giornata-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Consegna in giornata</Link>
            <Link href="/servizi/fiorista-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Fiorista Milano</Link>
            <Link href="/servizi/fiori-urgenti-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Fiori urgenti</Link>
            <Link href="/servizi/fiori-express-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Fiori express</Link>
            <Link href="/servizi/consegna-fiori-h24-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Ordini online H24</Link>
            <Link href="/servizi/consegna-fiori-provincia-milano" className="rounded-full border border-black/15 bg-white px-5 py-3 font-semibold">Milano e provincia</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 py-16"><div className="mx-auto max-w-6xl px-6"><h2 className="text-3xl font-bold">Consegna di fiori a Milano dal 2018</h2><p className="mt-4 max-w-3xl leading-8 text-neutral-600">Dal 2018 consegniamo fiori freschi a domicilio a Milano e provincia, secondo disponibilità. Un pensiero speciale per compleanni, anniversari o semplicemente per dire grazie.</p><div className="mt-5 flex flex-wrap gap-4"><Link href="/chi-siamo" className="underline">Chi siamo</Link><Link href="/servizi/consegna-fiori-in-giornata-milano" className="underline">Consegna in giornata</Link><Link href="/zone-consegna" className="underline">Zone di Milano</Link></div></div></section>
      <BenefitsSection/>
      <section className="mx-auto max-w-7xl px-6 py-16"><h2 className="text-3xl font-bold">Fiori per ogni occasione e quartiere di Milano</h2>
        <h3 className="mt-8 text-xl font-bold">Occasioni speciali</h3><div className="mt-4 flex flex-wrap gap-3">{[
          ["Compleanno","/bouquet"],["Anniversario","/prodotti/bouquet-anniversario"],["Amore e romanticismo","/fiori/rose"],["Laurea","/bouquet"],["Regali aziendali","/consegna-fiori-milano"]
        ].map(([label,url])=><Link className="rounded-full border px-5 py-2" key={label} href={url}>{label}</Link>)}</div>
        <h3 className="mt-8 text-xl font-bold">Zone di consegna</h3><div className="mt-4 flex flex-wrap gap-3">{["Centro Storico","Brera","Porta Nuova","Navigli","Isola","CityLife","Porta Romana","San Siro"].map(label=><Link className="rounded-full border px-5 py-2" key={label} href="/zone-consegna">{label}</Link>)}</div>
      </section><ReviewsSection compact />
      <SeoFaq />
      <Footer />
    </main>
  );
}
