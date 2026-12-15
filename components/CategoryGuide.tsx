import Link from "next/link";
import { getProductsByCategory } from "@/data/products";
import { DELIVERY_FEE, formatEur, getSizePrices } from "@/data/pricing";
import { DELIVERY_SLOTS } from "@/data/delivery-slots";
import { SITE_URL } from "@/lib/site";

type Guide = {
  category: string;
  name: string;
  season: string;
  meaning: string;
  occasions: string;
  care: string;
  duration: string;
  extraFaq: { q: string; a: string };
};

const guides: Record<string, Guide> = {
  rose: {
    category: "Rose",
    name: "rose",
    season: "Le rose sono disponibili tutto l'anno; i picchi di richiesta sono San Valentino (14 febbraio), la Festa della Donna (8 marzo) e la Festa della Mamma (seconda domenica di maggio).",
    meaning: "Le rose rosse comunicano amore e passione, quelle rosa gratitudine e ammirazione, le bianche nuovi inizi e rispetto, le gialle amicizia e allegria.",
    occasions: "anniversari, San Valentino, compleanni, richieste di scuse e ringraziamenti",
    care: "Appena arrivano, accorcia gli steli di 1-2 cm con un taglio obliquo, togli le foglie che finirebbero sott'acqua e usa un vaso pulito con acqua fresca e il conservante allegato, se presente. Cambia l'acqua ogni due giorni e tieni le rose lontane da fonti di calore e dalla frutta matura.",
    duration: "In condizioni normali le rose recise durano in genere da 5 a 10 giorni.",
    extraFaq: { q: "Che significato ha il colore delle rose?", a: "Rosso: amore e passione. Rosa: gratitudine e ammirazione. Bianco: nuovi inizi e rispetto. Giallo: amicizia e allegria." },
  },
  peonie: {
    category: "Peonie",
    name: "peonie",
    season: "In Italia la stagione naturale delle peonie va indicativamente da fine aprile a giugno; fuori stagione la disponibilità è limitata e dipende dai fornitori. Per questo conviene ordinare con anticipo e, per date precise, chiedere conferma su WhatsApp prima di pagare.",
    meaning: "Le peonie sono associate a romanticismo, prosperità e matrimonio felice: per questo sono molto richieste per anniversari, nozze e regali importanti.",
    occasions: "anniversari, matrimoni, compleanni e Festa della Mamma",
    care: "Le peonie spesso arrivano in boccio e si aprono in uno o due giorni. Taglia gli steli di 2-3 cm in obliquo, usa acqua fresca e cambiala ogni due giorni. Tienile in un ambiente fresco, lontano dal sole diretto: il calore le fa sbocciare e appassire più in fretta.",
    duration: "Una volta aperte durano in genere da 5 a 7 giorni.",
    extraFaq: { q: "Quando sono di stagione le peonie?", a: "Indicativamente da fine aprile a giugno. Fuori stagione la disponibilità è limitata: per una data precisa chiedi conferma su WhatsApp prima di ordinare." },
  },
  tulipani: {
    category: "Tulipani",
    name: "tulipani",
    season: "I tulipani sono fiori di stagione dall'inverno alla primavera, indicativamente da febbraio a maggio, con la disponibilità migliore a marzo e aprile.",
    meaning: "I tulipani rappresentano gioia, affetto e rinascita: sono un regalo luminoso e spontaneo, adatto anche senza una ricorrenza precisa.",
    occasions: "compleanni, Festa della Donna, Festa della Mamma, ringraziamenti e regali di primavera",
    care: "Usa acqua molto fresca e poca altezza di acqua nel vaso. Taglia gli steli di 1-2 cm. I tulipani continuano a crescere e si piegano verso la luce anche dopo il taglio: è normale. Non metterli nello stesso vaso dei narcisi, perché la loro linfa riduce la durata dei tulipani.",
    duration: "In vaso durano in genere da 5 a 7 giorni.",
    extraFaq: { q: "Perché i tulipani si piegano nel vaso?", a: "I tulipani continuano a crescere dopo il taglio e si orientano verso la luce, quindi gli steli possono allungarsi e curvarsi. È normale; basta riaccorciarli e cambiare l'acqua." },
  },
  girasoli: {
    category: "Girasoli",
    name: "girasoli",
    season: "I girasoli sono fiori estivi, con disponibilità più ampia indicativamente da giugno a settembre; negli altri mesi la disponibilità può essere ridotta.",
    meaning: "I girasoli simboleggiano energia, ottimismo e lealtà: sono il regalo ideale per portare buonumore e calore.",
    occasions: "compleanni, guarigione e incoraggiamento, ringraziamenti e sorprese estive",
    care: "I girasoli sono molto assetati: riempi il vaso con acqua fresca e controllala ogni giorno. Taglia gli steli di 2-3 cm in obliquo e togli le foglie che finirebbero sott'acqua. Tienili in un posto luminoso ma non al sole diretto del pomeriggio.",
    duration: "Con l'acqua cambiata di frequente durano in genere da 7 a 10 giorni.",
    extraFaq: { q: "Quando sono di stagione i girasoli?", a: "Indicativamente da giugno a settembre. Negli altri mesi la disponibilità può essere ridotta: chiedi conferma su WhatsApp per una data precisa." },
  },
  orchidee: {
    category: "Orchidee",
    name: "orchidee",
    season: "Le orchidee sono disponibili tutto l'anno e sono tra i regali più duraturi, adatti anche a chi non ha un giardino o un terrazzo.",
    meaning: "Le orchidee rappresentano eleganza, rarità e raffinatezza: sono una scelta di classe per ringraziare, congratularsi o festeggiare una nuova casa o un nuovo ufficio.",
    occasions: "lauree, nuove case e uffici, ringraziamenti, regali aziendali e occasioni formali",
    care: "Tieni l'orchidea in un punto luminoso ma senza sole diretto, lontano da correnti d'aria fredda e termosifoni. Annaffia con moderazione, circa una volta a settimana, lasciando sempre drenare l'acqua in eccesso: i ristagni sono la causa più comune di problemi.",
    duration: "Una Phalaenopsis in buona salute può restare in fiore per diverse settimane, spesso 2-3 mesi.",
    extraFaq: { q: "Come si annaffia un'orchidea ricevuta in regalo?", a: "Circa una volta a settimana, in modo moderato, lasciando drenare completamente l'acqua in eccesso. Evita il sole diretto e le correnti d'aria fredda." },
  },
};

export default function CategoryGuide({ slug }: { slug: keyof typeof guides }) {
  const g = guides[slug];
  const items = getProductsByCategory(g.category);
  const all = items.flatMap((p) => Object.values(getSizePrices(p.price)));
  const min = Math.min(...all);
  const max = Math.max(...all);
  const price = `${formatEur(min)} – ${formatEur(max)}`;
  const delivery = formatEur(DELIVERY_FEE);
  const faq = [
    { q: `Quanto costano le ${g.name} a Milano?`, a: `Nel catalogo le ${g.name} costano da ${formatEur(min)} a ${formatEur(max)}, a seconda della composizione e della dimensione (Piccolo, Medio, Premium). La consegna ha un costo fisso di ${delivery}.` },
    { q: `Consegnate le ${g.name} in giornata a Milano?`, a: `Puoi ordinare ogni giorno fino alle 20:00, secondo disponibilità di fiori, indirizzo e orario. Le fasce di consegna selezionabili sono ${DELIVERY_SLOTS.morning.label}, ${DELIVERY_SLOTS.afternoon.label} e ${DELIVERY_SLOTS.evening.label} (con supplemento di ${formatEur(DELIVERY_SLOTS.evening.surcharge)}). Per urgenze scrivici su WhatsApp prima di pagare.` },
    g.extraFaq,
    { q: `Quanto durano le ${g.name} in vaso?`, a: g.duration },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    url: `${SITE_URL}/fiori/${slug}`,
  };
  return (
    <section className="border-t border-black/10 bg-neutral-50 py-20" aria-labelledby="guida-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="guida-title" className="text-4xl font-bold tracking-tight">Guida alle {g.name}: prezzi, stagione e cura</h2>
        <dl className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6"><dt className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8c6f5a]">Prezzi</dt><dd className="mt-2 text-lg leading-7">Da {price}, consegna {delivery} a Milano.</dd></div>
          <div className="rounded-2xl bg-white p-6"><dt className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8c6f5a]">Fasce di consegna</dt><dd className="mt-2 text-lg leading-7">{DELIVERY_SLOTS.morning.label} e {DELIVERY_SLOTS.afternoon.label}; sera {DELIVERY_SLOTS.evening.label} (+{formatEur(DELIVERY_SLOTS.evening.surcharge)}).</dd></div>
          <div className="rounded-2xl bg-white p-6"><dt className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8c6f5a]">Orari</dt><dd className="mt-2 text-lg leading-7">Ogni giorno, sabato e domenica compresi, dalle 8:00 alle 20:00; ordini online fino alle 20:00.</dd></div>
          <div className="rounded-2xl bg-white p-6"><dt className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8c6f5a]">Dimensioni</dt><dd className="mt-2 text-lg leading-7">Piccolo, Medio e Premium, con messaggio personalizzato.</dd></div>
          <div className="rounded-2xl bg-white p-6"><dt className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8c6f5a]">Ideali per</dt><dd className="mt-2 text-lg leading-7">{g.occasions}.</dd></div>
        </dl>
        <div className="mt-10 space-y-6 text-lg leading-8 text-neutral-700">
          <p><strong>Stagione.</strong> {g.season}</p>
          <p><strong>Significato.</strong> {g.meaning}</p>
          <p><strong>Come curarle.</strong> {g.care} {g.duration}</p>
        </div>
        <h3 className="mt-14 text-3xl font-bold">Domande frequenti sulle {g.name}</h3>
        <div className="mt-6 space-y-3">
          {faq.map(({ q, a }) => (
            <details key={q} className="rounded-2xl bg-white p-6">
              <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
              <p className="mt-4 leading-7 text-neutral-600">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-neutral-600">Vedi anche: <Link className="underline" href="/consegna-fiori-milano">consegna fiori a Milano</Link>, <Link className="underline" href="/zone-consegna">zone di consegna</Link>, <Link className="underline" href="/come-funziona">come funziona</Link>.</p>
      </div>
    </section>
  );
}
