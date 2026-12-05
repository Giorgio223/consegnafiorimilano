import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog: fiori, regali e consegne a Milano",
  description: "Il magazine di Consegna Fiori Milano: guide, consigli e approfondimenti sulla consegna di bouquet e sulla logistica urbana.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Il blog di Consegna Fiori Milano", description: "Guide e storie dal mondo dei fiori e delle consegne a Milano.", url: SITE_URL + "/blog", siteName: SITE_NAME, locale: "it_IT", type: "website", images: ["/images/come-funziona.webp"] }
};
export default function Blog() {
  return <><Header/><main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <nav aria-label="Percorso" className="mb-8 text-sm text-neutral-600"><Link href="/">Home</Link> / Blog</nav>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8c6f5a]">Il nostro magazine</p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">Storie, fiori e Milano.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600">Dietro ogni bouquet c'è una storia. Scopri come nasce un regalo, come arriva a destinazione e come scegliere i fiori per le tue occasioni.</p>
      <div className="mt-12 grid gap-8">{blogPosts.map(post => <article key={post.slug} className="overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm md:grid md:grid-cols-2">
        <Image src={post.image} alt={post.imageAlt} width={1200} height={900} className="aspect-[4/3] h-full w-full object-cover"/>
        <div className="p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-widest text-[#8c6f5a]">Dietro le quinte · <time dateTime={post.date}>5 dicembre 2026</time></p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight"><Link href={"/blog/"+post.slug}>{post.title}</Link></h2>
          <p className="mt-5 leading-7 text-neutral-600">{post.description}</p>
          <Link className="mt-8 inline-block rounded-full bg-black px-6 py-3 font-semibold text-white" href={"/blog/"+post.slug}>Leggi l'articolo →</Link>
        </div>
      </article>)}</div>
    </section>
  </main><Footer/></>;
}
