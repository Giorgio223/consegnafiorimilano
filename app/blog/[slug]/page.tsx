import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/blog";
import { SITE_URL, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return blogPosts.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) notFound();
  const url = SITE_URL + "/blog/" + post.slug;
  return { title: post.title, description: post.description, alternates: {canonical:url},
    openGraph:{title:post.title,description:post.description,url,siteName:SITE_NAME,locale:"it_IT",type:"article",publishedTime:post.date,images:[{url:post.image,alt:post.imageAlt}]},
    twitter:{card:"summary_large_image", title:post.title, description:post.description, images:[post.image]} };
}
export default async function BlogArticle({params}:Props) {
  const {slug} = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) notFound();
  const url = SITE_URL + "/blog/" + slug;
  const schema = {"@context":"https://schema.org","@graph":[
    {"@type":"BlogPosting","@id":url+"#article",headline:post.title,description:post.description,datePublished:post.date,dateModified:post.date,inLanguage:"it-IT",image:SITE_URL+post.image,mainEntityOfPage:url,author:{"@id":SITE_URL+"/#business"},publisher:{"@id":SITE_URL+"/#business"}},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE_URL},{"@type":"ListItem",position:2,name:"Blog",item:SITE_URL+"/blog"},{"@type":"ListItem",position:3,name:post.title,item:url}]}
  ]};
  return <><Header/><main className="bg-[#faf8f5] text-[#1f1f1f]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <article className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
      <nav aria-label="Percorso" className="mb-8 text-sm text-neutral-600"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / Logistica</nav>
      <header className="max-w-4xl"><p className="text-xs font-bold uppercase tracking-[0.24em] text-[#8c6f5a]">Dietro le quinte · Milano</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{post.title}</h1>
        <p className="mt-6 text-xl leading-8 text-neutral-600">{post.description}</p>
        <p className="mt-6 text-sm text-neutral-600">Redazione Consegna Fiori Milano · <time dateTime={post.date}>5 dicembre 2026</time></p>
      </header>
      <Image src={post.image} alt={post.imageAlt} width={1200} height={900} priority className="mt-10 aspect-[16/9] w-full rounded-[2rem] object-cover"/>
      <div className="mt-12 grid gap-12 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside><nav aria-label="Indice" className="rounded-2xl border border-black/10 bg-white p-6"><h2 className="font-bold">In questo articolo</h2><ol className="mt-4 space-y-3 text-sm leading-6">{post.sections.map(s=><li key={s.id}><a className="hover:underline" href={"#"+s.id}>{s.title}</a></li>)}<li><a href="#faq">Domande frequenti</a></li></ol></nav></aside>
        <div className="max-w-3xl">
          {post.sections.map(s=><section key={s.id} id={s.id} className="mb-12 scroll-mt-64"><h2 className="text-3xl font-bold tracking-tight">{s.title}</h2>{s.paragraphs.map((p,i)=><p key={i} className="mt-5 text-lg leading-8 text-neutral-700">{p}</p>)}{s.id==="partner"&&<div className="mt-7 rounded-2xl border border-[#8c6f5a]/30 bg-white p-6"><p className="text-xs font-bold uppercase tracking-widest text-[#8c6f5a]">Il nostro partner logistico</p><h3 className="mt-2 text-2xl font-bold">Consegnah24</h3><p className="mt-3 leading-7 text-neutral-600">Corriere urbano a Milano, servizio H24 e trasporto con auto elettriche.</p><a href="https://www.consegnah24.it/" className="mt-4 inline-block font-semibold underline underline-offset-4">Scopri il servizio di consegna Consegnah24.it →</a></div>}</section>)}
          <section id="faq" className="scroll-mt-64 border-t border-black/10 pt-10"><h2 className="text-3xl font-bold">Domande frequenti</h2>{post.faqs.map(f=><details key={f.q} className="mt-4 rounded-xl border border-black/10 bg-white p-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 leading-7 text-neutral-700">{f.a}</p></details>)}</section>
          <section className="mt-12 rounded-[2rem] bg-black p-8 text-white sm:p-10"><h2 className="text-3xl font-bold">A chi vuoi regalare un sorriso?</h2><p className="mt-4 leading-7 text-white/80">Scopri i nostri bouquet e scegli la composizione per la tua prossima consegna a Milano.</p><Link href="/bouquet" className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-black">Scegli i fiori</Link><div className="mt-6 flex flex-wrap gap-5 text-sm underline"><Link href="/come-funziona">Come funziona</Link><Link href="/zone-consegna">Zone di consegna</Link><Link href="/blog">Tutti gli articoli</Link></div></section>
        </div>
      </div>
    </article>
  </main><Footer/></>;
}
