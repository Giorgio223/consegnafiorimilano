import { formatEur, getSizePrices } from "@/data/pricing";
import { languageAlternates } from "@/lib/i18n";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import CategoryGuide from "@/components/CategoryGuide";
export const metadata: Metadata = {
  title: "Peonie a Domicilio Milano | Consegna Peonie Milano",
  description:
    "Scopri bouquet di peonie rosa, bianche e romantiche con consegna a domicilio a Milano. Ordina online composizioni eleganti e raffinate.",
  alternates: {
    canonical: "/fiori/peonie",
     languages: languageAlternates("/fiori/peonie"),
  },
};

const products = [
  {
    name: "Peonie Rosa",
    slug: "peonie-rosa",
    price: "89 €",
    image:
      "/images/peonie-rosa.webp",
    description:
      "Peonie rosa delicate e romantiche per un regalo elegante e speciale.",
  },
  {
    name: "Peonie Bianche",
    slug: "peonie-bianche",
    price: "95 €",
    image:
      "/images/peonie-bianche.webp",
    description:
      "Una composizione luminosa di peonie bianche dal carattere raffinato.",
  },
  {
    name: "Bouquet Peonie Premium",
    slug: "bouquet-peonie-premium",
    price: "109 €",
    image:
      "/images/bouquet-peonie-premium.webp",
    description:
      "Un bouquet importante di peonie selezionate per occasioni speciali.",
  },
  {
    name: "Peonie Romantiche",
    slug: "peonie-romantiche",
    price: "99 €",
    image:
      "/images/peonie-romantiche.webp",
    description:
      "Una composizione morbida e romantica, perfetta per sorprendere.",
  },
];

export default function PeonieCategoryPage() {
  return (
    <main className="min-h-screen bg-white text-[#1f1f1f]">
      <Header />

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8c6f5a]">
            Peonie Milano
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
            Peonie con consegna a domicilio a Milano
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            Scopri bouquet di peonie eleganti e romantiche con consegna a
            domicilio a Milano.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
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
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-xl font-bold">{product.name}</h2>

                    <span className="whitespace-nowrap font-semibold">
                      {`Da ${formatEur(getSizePrices().Piccolo)}`}
                    </span>
                  </div>

                  <p className="mt-4 leading-7 text-neutral-600">
                    {product.description}
                  </p>

                  <Link
                    href={`/prodotti/${product.slug}`}
                    className="mt-7 block rounded-full bg-black px-6 py-4 text-center font-semibold text-white transition hover:opacity-80"
                  >
                    Scopri il prodotto
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8c6f5a]">
            Peonie a Milano
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            Bouquet di peonie per momenti speciali
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-8 text-neutral-600">
            <p>
              Le peonie sono apprezzate per il loro aspetto elegante e
              romantico. Sono perfette per anniversari, compleanni e regali
              importanti.
            </p>

            <p>
              Scegli il bouquet che preferisci, apri la scheda prodotto per
              leggere tutti i dettagli e procedi con l&apos;ordine online.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-black py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Scopri anche gli altri fiori
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/fiori/rose"
              className="rounded-full bg-white px-7 py-4 font-semibold text-black"
            >
              Rose
            </Link>

            <Link
              href="/fiori/tulipani"
              className="rounded-full bg-white px-7 py-4 font-semibold text-black"
            >
              Tulipani
            </Link>

            <Link
              href="/fiori/girasoli"
              className="rounded-full bg-white px-7 py-4 font-semibold text-black"
            >
              Girasoli
            </Link>

            <Link
              href="/fiori/orchidee"
              className="rounded-full bg-white px-7 py-4 font-semibold text-black"
            >
              Orchidee
            </Link>
          </div>
        </div>
      </section>

      <CategoryGuide slug="peonie" />

      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-neutral-600 md:flex-row md:justify-between">
          <p>© 2026 Consegna Fiori Milano</p>
          <p>Peonie con consegna a domicilio a Milano</p>
        </div>
      </footer>
    </main>
  );
}
