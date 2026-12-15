export type Product = {
  name: string;
  slug: string;
  price: number;
  category: string;
  image: string;
  shortDescription: string;
  description: string;
  compositionNotes?: string;
  stemsNotes?: string;
  occasionNotes?: string;
  careNotes?: string;
};

export const products: Product[] = [
  {
    name: "Bouquet Eleganza",
    slug: "bouquet-eleganza",
    price: 59,
    category: "Bouquet",
    image:
      "/images/bouquet-eleganza.webp",
    shortDescription:
      "Un bouquet elegante e raffinato con fiori freschi selezionati.",
    description:
      "Bouquet Eleganza è una composizione floreale raffinata, pensata per compleanni, anniversari, ringraziamenti e momenti speciali.",
  },
  {
    name: "Rose Rosse Premium",
    slug: "rose-rosse-premium",
    price: 79,
    category: "Rose",
    image:
      "/images/rose-rosse-premium.webp",
    shortDescription:
      "Rose rosse premium per anniversari e sorprese romantiche.",
    description:
      "Una composizione di rose rosse selezionate per esprimere amore, passione e attenzione.",
  },
  {
    name: "Bouquet Primavera",
    slug: "bouquet-primavera",
    price: 49,
    category: "Bouquet",
    image:
      "/images/bouquet-primavera.webp",
    shortDescription:
      "Un bouquet luminoso e colorato, perfetto per regalare un sorriso.",
    description:
      "Bouquet Primavera combina colori vivaci e fiori freschi per creare una composizione allegra e luminosa.",
  },
  {
    name: "Bouquet Romantico",
    slug: "bouquet-romantico",
    price: 69,
    category: "Bouquet",
    image:
      "/images/bouquet-romantico.webp",
    shortDescription:
      "Una composizione delicata e romantica pensata per sorprendere.",
    description:
      "Bouquet Romantico è pensato per chi vuole inviare un messaggio speciale attraverso i fiori.",
  },
  {
    name: "Bouquet Bianco",
    slug: "bouquet-bianco",
    price: 64,
    category: "Bouquet",
    image:
      "/images/bouquet-bianco.webp",
    shortDescription:
      "Fiori bianchi eleganti per occasioni importanti.",
    description:
      "Una composizione floreale dai toni bianchi, elegante e luminosa.",
  },
  {
    name: "Bouquet Colorato",
    slug: "bouquet-colorato",
    price: 55,
    category: "Bouquet",
    image:
      "/images/bouquet-colorato.webp",
    shortDescription:
      "Un mix di colori vivaci per portare energia e allegria.",
    description:
      "Bouquet Colorato è una composizione allegra e vivace, ideale per compleanni e sorprese.",
  },


  {
    name: "Bouquet Amore Milano",
    slug: "bouquet-amore-milano",
    price: 72,
    category: "Bouquet",
    image:
      "/images/bouquet-amore-milano.webp",
    shortDescription:
      "Fiori romantici dai toni delicati per sorprendere una persona speciale.",
    description:
      "Una composizione romantica pensata per dichiarazioni, anniversari e sorprese con consegna a domicilio a Milano.",
  },
  {
    name: "Bouquet Compleanno Felice",
    slug: "bouquet-compleanno-felice",
    price: 58,
    category: "Bouquet",
    image:
      "/images/bouquet-compleanno-felice.webp",
    shortDescription:
      "Un bouquet vivace e festoso per augurare buon compleanno.",
    description:
      "Fiori freschi e colori allegri per trasformare un compleanno in un momento ancora più speciale.",
  },
  {
    name: "Bouquet Dolce Sorpresa",
    slug: "bouquet-dolce-sorpresa",
    price: 62,
    category: "Bouquet",
    image:
      "/images/bouquet-dolce-sorpresa.webp",
    shortDescription:
      "Una composizione morbida e luminosa per una sorpresa inaspettata.",
    description:
      "Bouquet Dolce Sorpresa unisce fiori freschi e tonalità eleganti per un regalo spontaneo e memorabile.",
  },
  {
    name: "Bouquet Milano Chic",
    slug: "bouquet-milano-chic",
    price: 85,
    category: "Bouquet",
    image:
      "/images/bouquet-milano-chic.webp",
    shortDescription:
      "Una proposta moderna ed elegante ispirata allo stile milanese.",
    description:
      "Una composizione floreale raffinata per chi cerca un regalo elegante con consegna a Milano.",
  },
  {
    name: "Bouquet Festa",
    slug: "bouquet-festa",
    price: 56,
    category: "Bouquet",
    image:
      "/images/bouquet-festa.webp",
    shortDescription:
      "Colori allegri e fiori freschi per festeggiare ogni occasione.",
    description:
      "Bouquet Festa è pensato per compleanni, congratulazioni e momenti da celebrare insieme.",
  },
  {
    name: "Bouquet Rosa Cipria",
    slug: "bouquet-rosa-cipria",
    price: 68,
    category: "Bouquet",
    image:
      "/images/bouquet-rosa-cipria.webp",
    shortDescription:
      "Tonalità rosa delicate per un regalo romantico e raffinato.",
    description:
      "Una composizione nei toni rosa, ideale per sorprendere con eleganza e delicatezza.",
  },
  {
    name: "Bouquet Luce",
    slug: "bouquet-luce",
    price: 61,
    category: "Bouquet",
    image:
      "/images/bouquet-luce.webp",
    shortDescription:
      "Fiori chiari e luminosi per portare serenità e bellezza.",
    description:
      "Bouquet Luce è una composizione fresca e luminosa adatta a ringraziamenti e occasioni speciali.",
  },
  {
    name: "Bouquet Passione",
    slug: "bouquet-passione",
    price: 76,
    category: "Bouquet",
    image:
      "/images/bouquet-passione.webp",
    shortDescription:
      "Una composizione intensa pensata per esprimere emozioni forti.",
    description:
      "Bouquet Passione combina tonalità profonde e fiori scelti per un regalo romantico di grande effetto.",
  },
  {
    name: "Bouquet Auguri",
    slug: "bouquet-auguri",
    price: 54,
    category: "Bouquet",
    image:
      "/images/bouquet-auguri.webp",
    shortDescription:
      "Un bouquet fresco e colorato per inviare i tuoi migliori auguri.",
    description:
      "Una composizione versatile per compleanni, congratulazioni e piccoli grandi traguardi.",
  },
  {
    name: "Bouquet Mamma",
    slug: "bouquet-mamma",
    price: 73,
    category: "Bouquet",
    image:
      "/images/bouquet-mamma.webp",
    shortDescription:
      "Fiori delicati per dire grazie alla mamma con un gesto speciale.",
    description:
      "Bouquet Mamma è pensato per la Festa della Mamma, compleanni e sorprese piene di affetto.",
  },
  {
    name: "Bouquet Anniversario",
    slug: "bouquet-anniversario",
    price: 82,
    category: "Bouquet",
    image:
      "/images/bouquet-anniversario.webp",
    shortDescription:
      "Una composizione elegante per celebrare una storia importante.",
    description:
      "Fiori freschi selezionati per anniversari e ricorrenze romantiche con consegna a Milano.",
  },
  {
    name: "Bouquet Sogno Rosa",
    slug: "bouquet-sogno-rosa",
    price: 66,
    category: "Bouquet",
    image:
      "/images/bouquet-sogno-rosa.webp",
    shortDescription:
      "Tonalità rosa e atmosfera romantica in una composizione delicata.",
    description:
      "Bouquet Sogno Rosa è un regalo elegante per compleanni, anniversari e sorprese romantiche.",
  },
  {
    name: "Bouquet Buongiorno",
    slug: "bouquet-buongiorno",
    price: 52,
    category: "Bouquet",
    image:
      "/images/bouquet-buongiorno.webp",
    shortDescription:
      "Fiori freschi e luminosi per iniziare la giornata con un sorriso.",
    description:
      "Una composizione allegra da inviare a domicilio a Milano per una sorpresa spontanea.",
  },
  {
    name: "Bouquet Grazie",
    slug: "bouquet-grazie",
    price: 57,
    category: "Bouquet",
    image:
      "/images/bouquet-grazie.webp",
    shortDescription:
      "Un modo elegante e sincero per dire grazie con i fiori.",
    description:
      "Bouquet Grazie è una composizione fresca e curata per esprimere riconoscenza e affetto.",
  },
  {
    name: "Bouquet Congratulazioni",
    slug: "bouquet-congratulazioni",
    price: 63,
    category: "Bouquet",
    image:
      "/images/bouquet-congratulazioni.webp",
    shortDescription:
      "Una composizione festosa per celebrare un successo importante.",
    description:
      "Fiori freschi e colori luminosi per lauree, promozioni, nuove case e nuovi inizi.",
  },
  {
    name: "Bouquet Delicato",
    slug: "bouquet-delicato",
    price: 60,
    category: "Bouquet",
    image:
      "/images/bouquet-delicato.webp",
    shortDescription:
      "Fiori dai toni morbidi per un regalo semplice e raffinato.",
    description:
      "Bouquet Delicato è pensato per chi ama uno stile elegante, naturale e senza eccessi.",
  },
  {
    name: "Bouquet Luxury Milano",
    slug: "bouquet-luxury-milano",
    price: 129,
    category: "Bouquet",
    image:
      "/images/bouquet-luxury-milano.webp",
    shortDescription:
      "Una composizione premium di grande presenza e raffinatezza.",
    description:
      "Bouquet Luxury Milano è una proposta importante per occasioni speciali e regali di prestigio.",
  },
  {
    name: "Bouquet Piccolo Pensiero",
    slug: "bouquet-piccolo-pensiero",
    price: 45,
    category: "Bouquet",
    image:
      "/images/bouquet-piccolo-pensiero.webp",
    shortDescription:
      "Un gesto semplice e curato per far sapere a qualcuno che lo pensi.",
    description:
      "Una composizione compatta di fiori freschi, ideale per una sorpresa spontanea a Milano.",
  },
  {
    name: "Bouquet Grande Emozione",
    slug: "bouquet-grande-emozione",
    price: 99,
    category: "Bouquet",
    image:
      "/images/bouquet-grande-emozione.webp",
    shortDescription:
      "Un bouquet importante per momenti che meritano di essere ricordati.",
    description:
      "Una composizione ricca e scenografica per anniversari, compleanni e grandi sorprese.",
  },
  {
    name: "Bouquet Armonia",
    slug: "bouquet-armonia",
    price: 67,
    category: "Bouquet",
    image:
      "/images/bouquet-armonia.webp",
    shortDescription:
      "Colori equilibrati e fiori freschi in una composizione armoniosa.",
    description:
      "Bouquet Armonia unisce eleganza e naturalezza per un regalo adatto a molte occasioni.",
  },
  {
    name: "Bouquet Eleganza Bianca",
    slug: "bouquet-eleganza-bianca",
    price: 78,
    category: "Bouquet",
    image:
      "/images/bouquet-eleganza-bianca.webp",
    shortDescription:
      "Una composizione chiara e sofisticata per un regalo di classe.",
    description:
      "Fiori bianchi e tonalità delicate per cerimonie, ringraziamenti e occasioni importanti.",
  },
  {
    name: "Bouquet Cuore Felice",
    slug: "bouquet-cuore-felice",
    price: 65,
    category: "Bouquet",
    image:
      "/images/bouquet-cuore-felice.webp",
    shortDescription:
      "Un bouquet allegro e romantico per regalare un sorriso.",
    description:
      "Una composizione fresca e colorata pensata per sorprendere con affetto e leggerezza.",
  },
  {
    name: "Bouquet Festa della Donna",
    slug: "bouquet-festa-della-donna",
    price: 59,
    category: "Bouquet",
    image:
      "/images/bouquet-festa-della-donna.webp",
    shortDescription:
      "Una proposta luminosa per celebrare una donna speciale.",
    description:
      "Fiori freschi e colori solari per la Festa della Donna e per ogni occasione dedicata a lei.",
  },
  {
    name: "Bouquet San Valentino",
    slug: "bouquet-san-valentino",
    price: 88,
    category: "Bouquet",
    image:
      "/images/bouquet-san-valentino.webp",
    shortDescription:
      "Una composizione romantica pensata per il giorno degli innamorati.",
    description:
      "Bouquet San Valentino è una proposta intensa ed elegante per sorprendere la persona amata a Milano.",
  },
  {
    name: "Bouquet Sera Speciale",
    slug: "bouquet-sera-speciale",
    price: 74,
    category: "Bouquet",
    image:
      "/images/bouquet-sera-speciale.webp",
    shortDescription:
      "Fiori eleganti per accompagnare una cena, un invito o una sorpresa.",
    description:
      "Una composizione raffinata pensata per rendere speciale una serata importante.",
  },

  {
    name: "12 Rose Rosse Premium",
    slug: "12-rose-rosse-premium",
    price: 69,
    category: "Rose",
    image:
      "/images/12-rose-rosse-premium.webp",
    shortDescription:
      "Dodici rose rosse selezionate per un regalo romantico.",
    description:
      "Dodici rose rosse premium selezionate per un regalo romantico e importante.",
  },
  {
    name: "24 Rose Rosse",
    slug: "24-rose-rosse",
    price: 119,
    category: "Rose",
    image:
      "/images/24-rose-rosse.webp",
    shortDescription:
      "Un bouquet importante di rose rosse.",
    description:
      "Ventiquattro rose rosse per un gesto importante e indimenticabile.",
  },
  {
    name: "Rose Rosa Elegance",
    slug: "rose-rosa-elegance",
    price: 74,
    category: "Rose",
    image:
      "/images/rose-rosa-elegance.webp",
    shortDescription:
      "Rose rosa delicate e raffinate.",
    description:
      "Una composizione delicata di rose rosa per compleanni e occasioni speciali.",
  },
  {
    name: "Bouquet Rose Romantico",
    slug: "bouquet-rose-romantico",
    price: 89,
    category: "Rose",
    image:
      "/images/bouquet-rose-romantico.webp",
    shortDescription:
      "Una composizione romantica di rose.",
    description:
      "Un bouquet romantico di rose pensato per anniversari e dichiarazioni.",
  },

  {
    name: "Peonie Rosa",
    slug: "peonie-rosa",
    price: 89,
    category: "Peonie",
    image:
      "/images/peonie-rosa.webp",
    shortDescription:
      "Peonie rosa delicate e romantiche.",
    description:
      "Una composizione romantica di peonie rosa, perfetta per compleanni e anniversari.",
  },
  {
    name: "Peonie Bianche",
    slug: "peonie-bianche",
    price: 95,
    category: "Peonie",
    image:
      "/images/peonie-bianche.webp",
    shortDescription:
      "Peonie bianche eleganti e luminose.",
    description:
      "Peonie bianche eleganti e luminose, pensate per occasioni importanti.",
  },
  {
    name: "Bouquet Peonie Premium",
    slug: "bouquet-peonie-premium",
    price: 109,
    category: "Peonie",
    image:
      "/images/bouquet-peonie-premium.webp",
    shortDescription:
      "Un bouquet premium di peonie.",
    description:
      "Una composizione premium di peonie selezionate per un regalo importante.",
  },
  {
    name: "Peonie Romantiche",
    slug: "peonie-romantiche",
    price: 99,
    category: "Peonie",
    image:
      "/images/peonie-romantiche.webp",
    shortDescription:
      "Una composizione morbida e romantica.",
    description:
      "Peonie Romantiche è una composizione delicata pensata per occasioni speciali.",
  },

  {
    name: "Tulipani Colorati",
    slug: "tulipani-colorati",
    price: 54,
    category: "Tulipani",
    image:
      "/images/tulipani-colorati.webp",
    shortDescription:
      "Un bouquet allegro di tulipani colorati.",
    description:
      "Una composizione fresca e colorata di tulipani, ideale per compleanni e sorprese.",
  },
  {
    name: "Tulipani Rosa",
    slug: "tulipani-rosa",
    price: 59,
    category: "Tulipani",
    image:
      "/images/tulipani-rosa.webp",
    shortDescription:
      "Tulipani rosa delicati ed eleganti.",
    description:
      "Tulipani rosa delicati ed eleganti, perfetti per sorprendere una persona speciale.",
  },
  {
    name: "Tulipani Bianchi",
    slug: "tulipani-bianchi",
    price: 64,
    category: "Tulipani",
    image:
      "/images/tulipani-bianchi.webp",
    shortDescription:
      "Tulipani bianchi luminosi.",
    description:
      "Tulipani bianchi luminosi e raffinati per occasioni importanti.",
  },
  {
    name: "Bouquet Tulipani Premium",
    slug: "bouquet-tulipani-premium",
    price: 79,
    category: "Tulipani",
    image:
      "/images/bouquet-tulipani-premium.webp",
    shortDescription:
      "Una selezione premium di tulipani.",
    description:
      "Una composizione premium di tulipani selezionati per momenti importanti.",
  },

  {
    name: "Girasoli Milano",
    slug: "girasoli-milano",
    price: 52,
    category: "Girasoli",
    image:
      "/images/girasoli-milano.webp",
    shortDescription:
      "Un bouquet solare di girasoli.",
    description:
      "Un bouquet luminoso di girasoli freschi, perfetto per portare allegria.",
  },
  {
    name: "Bouquet Girasoli Premium",
    slug: "bouquet-girasoli-premium",
    price: 69,
    category: "Girasoli",
    image:
      "/images/bouquet-girasoli-premium.webp",
    shortDescription:
      "Una composizione premium di girasoli.",
    description:
      "Una composizione premium di girasoli selezionati per un regalo speciale.",
  },
  {
    name: "Girasoli e Fiori Colorati",
    slug: "girasoli-fiori-colorati",
    price: 64,
    category: "Girasoli",
    image:
      "/images/girasoli-fiori-colorati.webp",
    shortDescription:
      "Girasoli e fiori colorati.",
    description:
      "Una composizione vivace che combina girasoli e fiori colorati.",
  },
  {
    name: "Bouquet Sole di Milano",
    slug: "bouquet-sole-milano",
    price: 74,
    category: "Girasoli",
    image:
      "/images/bouquet-sole-milano.webp",
    shortDescription:
      "Un bouquet allegro e luminoso.",
    description:
      "Una composizione luminosa e originale pensata per sorprendere.",
  },

  {
    name: "Orchidea Bianca Elegance",
    slug: "orchidea-bianca-elegance",
    price: 69,
    category: "Orchidee",
    image:
      "/images/orchidea-bianca-elegance.webp",
    shortDescription:
      "Un'orchidea bianca elegante e raffinata.",
    description:
      "Un'orchidea bianca elegante e sofisticata, ideale per occasioni importanti.",
  },
  {
    name: "Orchidea Rosa Premium",
    slug: "orchidea-rosa-premium",
    price: 79,
    category: "Orchidee",
    image:
      "/images/orchidea-rosa-premium.webp",
    shortDescription:
      "Un'orchidea rosa delicata.",
    description:
      "Un'orchidea rosa delicata e raffinata, pensata per un regalo elegante.",
  },
  {
    name: "Composizione Orchidee",
    slug: "composizione-orchidee",
    price: 99,
    category: "Orchidee",
    image:
      "/images/composizione-orchidee.webp",
    shortDescription:
      "Una composizione elegante di orchidee.",
    description:
      "Una composizione elegante di orchidee pensata per occasioni importanti.",
  },
  {
    name: "Orchidea Luxury Milano",
    slug: "orchidea-luxury-milano",
    price: 119,
    category: "Orchidee",
    image:
      "/images/orchidea-luxury-milano.webp",
    shortDescription:
      "Una proposta premium e sofisticata.",
    description:
      "Una proposta premium pensata per chi desidera un regalo elegante e memorabile.",
  },
  {
    name: "Bouquet Natale Rosso",
    slug: "bouquet-natale-rosso",
    price: 69,
    category: "Bouquet",
    image:
      "/images/bouquet-natale-rosso.webp",
    shortDescription:
      "Bouquet natalizio con rose rosse, amaryllis e rametti di abete.",
    description:
      "Una composizione di dicembre in toni rossi e verdi, pensata per regali di Natale, cene delle feste e decorazioni della tavola.",
  },
  {
    name: "Bouquet Bianco Invernale",
    slug: "bouquet-bianco-invernale",
    price: 66,
    category: "Bouquet",
    image:
      "/images/bouquet-bianco-invernale.webp",
    shortDescription:
      "Rose e lisianthus bianchi con eucalipto e rametti di pino.",
    description:
      "Un bouquet elegante in bianco e verde, adatto a regali sobri, uffici e occasioni invernali.",
  },
  {
    name: "Stella di Natale",
    slug: "stella-di-natale",
    price: 45,
    category: "Bouquet",
    image:
      "/images/stella-di-natale.webp",
    shortDescription:
      "Stella di Natale rossa in vaso con nastro dorato.",
    description:
      "La pianta simbolo delle feste, in vaso, per un regalo che resta decorativo per diverse settimane se curata correttamente.",
  },
  {
    name: "Bouquet Amaryllis",
    slug: "bouquet-amaryllis",
    price: 62,
    category: "Bouquet",
    image:
      "/images/bouquet-amaryllis.webp",
    shortDescription:
      "Amaryllis rossi e bianchi con eucalipto e rametti di pino.",
    description:
      "Un bouquet scenografico di amaryllis, fiore tipico dell'inverno, per regali di Natale e Capodanno.",
  },
  {
    name: "Bouquet Capodanno Oro",
    slug: "bouquet-capodanno-oro",
    price: 72,
    category: "Bouquet",
    image:
      "/images/bouquet-capodanno-oro.webp",
    shortDescription:
      "Rose champagne e bianche con lisianthus e rametti dorati per il Capodanno.",
    description:
      "Un bouquet luminoso nei toni champagne, bianco e oro, pensato per brindisi, cene di Capodanno e auguri di buon anno.",
  },
  {
    name: "Bouquet Natale Bianco e Oro",
    slug: "bouquet-natale-bianco-oro",
    price: 68,
    category: "Bouquet",
    image:
      "/images/bouquet-natale-bianco-oro.webp",
    shortDescription:
      "Rose bianche, pigne ed eucalipto con piccoli dettagli dorati.",
    description:
      "Una composizione natalizia elegante in bianco e oro, adatta a regali sobri, uffici e tavole delle feste.",
  },
  {
    name: "12 Rose Rosse Natale",
    slug: "12-rose-rosse-natale",
    price: 89,
    category: "Rose",
    image:
      "/images/12-rose-rosse-natale.webp",
    shortDescription:
      "Dodici rose rosse a stelo lungo con rametti di abete e nastro dorato.",
    description:
      "Il classico regalo romantico delle feste: rose rosse in carta verde scuro con nastro dorato e un tocco di abete.",
  },
  {
    name: "Bouquet Inverno Romantico",
    slug: "bouquet-inverno-romantico",
    price: 64,
    category: "Bouquet",
    image:
      "/images/bouquet-inverno-romantico.webp",
    shortDescription:
      "Rose rosa e bianche con eustoma ed eucalipto argentato.",
    description:
      "Un bouquet delicato nei toni del rosa e del bianco, per un pensiero romantico durante le feste.",
  },
  {
    name: "Bouquet Foresta Invernale",
    slug: "bouquet-foresta-invernale",
    price: 58,
    category: "Bouquet",
    image:
      "/images/bouquet-foresta-invernale.webp",
    shortDescription:
      "Abete, pigne, bacche rosse e rose bianche in carta kraft.",
    description:
      "Una composizione dal carattere naturale, con rametti di abete, pigne e bacche, ideale per l'atmosfera delle feste.",
  },
  {
    name: "Centrotavola Natalizio",
    slug: "centrotavola-natalizio",
    price: 75,
    category: "Bouquet",
    image:
      "/images/centrotavola-natalizio.webp",
    shortDescription:
      "Rose rosse, pino e bacche in una ciotola bassa con due candele bianche.",
    description:
      "Un centrotavola per il pranzo di Natale o la cena di Capodanno: composizione bassa, pensata per non coprire la vista tra i commensali.",
  },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getProductsByCategory = (category: string) => products.filter((product) => product.category === category);

export const winterSlugs = ["bouquet-natale-rosso","bouquet-natale-bianco-oro","bouquet-capodanno-oro","12-rose-rosse-natale","stella-di-natale","bouquet-amaryllis","bouquet-bianco-invernale","bouquet-inverno-romantico","bouquet-foresta-invernale","centrotavola-natalizio"];
export const getWinterProducts = () => winterSlugs.map((slug) => products.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p));
