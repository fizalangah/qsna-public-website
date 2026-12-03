import { defineLocalized, type Category } from "./types";

export const categories: Category[] = [
  {
    id: "quran",
    slug: "quran",
    i18n: defineLocalized({
      en: { name: "Quran & Quranic Studies", description: "Reading, recitation, understanding and care of the Quran." },
      fr: { name: "Coran et études coraniques", description: "Lecture, récitation, compréhension et soin du Coran." },
      es: { name: "Corán y estudios coránicos", description: "Lectura, recitación, comprensión y cuidado del Corán." },
      de: { name: "Koran und Koranstudien", description: "Lesen, Rezitation, Verständnis und Umgang mit dem Koran." },
      ar: { name: "القرآن وعلومه", description: "القراءة والتلاوة والفهم والعناية بالقرآن." },
      pt: { name: "Corão e estudos corânicos", description: "Leitura, recitação, compreensão e cuidado do Corão." },
    }),
  },
  {
    id: "arabic",
    slug: "arabic",
    i18n: defineLocalized({
      en: { name: "Arabic Language", description: "Everyday communication and the language behind classical texts." },
      fr: { name: "Langue arabe", description: "Communication courante et langue des textes classiques." },
      es: { name: "Lengua árabe", description: "Comunicación cotidiana y lengua de los textos clásicos." },
      de: { name: "Arabische Sprache", description: "Alltagskommunikation und Sprache klassischer Texte." },
      ar: { name: "اللغة العربية", description: "التواصل اليومي ولغة النصوص الكلاسيكية." },
      pt: { name: "Língua árabe", description: "Comunicação cotidiana e língua dos textos clássicos." },
    }),
  },
  {
    id: "hadith",
    slug: "hadith",
    i18n: defineLocalized({
      en: { name: "Hadith & Sunnah", description: "Approaching prophetic guidance with care and context." },
      fr: { name: "Hadith et Sounna", description: "Aborder la guidance prophétique avec soin et contexte." },
      es: { name: "Hadices y Sunna", description: "Acercarse a la guía profética con cuidado y contexto." },
      de: { name: "Hadith und Sunna", description: "Prophetische Leitung mit Sorgfalt und Kontext angehen." },
      ar: { name: "الحديث والسنة", description: "التعامل مع الهدي النبوي بعناية وسياق." },
      pt: { name: "Hadith e Suna", description: "Abordar a orientação profética com cuidado e contexto." },
    }),
  },
  {
    id: "fiqh",
    slug: "fiqh",
    i18n: defineLocalized({
      en: { name: "Fiqh & Islamic Law", description: "Understanding worship, transactions and daily rulings." },
      fr: { name: "Fiqh et droit islamique", description: "Comprendre l'adoration, les transactions et les règles quotidiennes." },
      es: { name: "Fiqh y derecho islámico", description: "Comprender la adoración, las transacciones y las normas diarias." },
      de: { name: "Fiqh und islamisches Recht", description: "Gottesdienst, Transaktionen und alltägliche Regelungen verstehen." },
      ar: { name: "الفقه والشريعة الإسلامية", description: "فهم العبادات والمعاملات والأحكام اليومية." },
      pt: { name: "Fiqh e direito islâmico", description: "Compreender a adoração, as transações e as regras diárias." },
    }),
  },
  {
    id: "aqeedah",
    slug: "aqeedah",
    i18n: defineLocalized({
      en: { name: "Aqeedah & Islamic Theology", description: "Belief, creed and the questions that shape a worldview." },
      fr: { name: "Aqida et théologie islamique", description: "Croyance, credo et questions qui façonnent une vision du monde." },
      es: { name: "Aqidah y teología islámica", description: "Creencia, doctrina y preguntas que conforman una visión del mundo." },
      de: { name: "Aqida und islamische Theologie", description: "Glaube, Bekenntnis und Fragen, die ein Weltbild prägen." },
      ar: { name: "العقيدة واللاهوت الإسلامي", description: "الإيمان والعقيدة والأسئلة التي تشكّل نظرة العالم." },
      pt: { name: "Aqidah e teologia islâmica", description: "Crença, dogma e perguntas que moldam uma visão de mundo." },
    }),
  },
  {
    id: "seerah",
    slug: "seerah",
    i18n: defineLocalized({
      en: { name: "Seerah & Islamic History", description: "The Prophetic life and the wider story of Muslim civilisations." },
      fr: { name: "Sirah et histoire islamique", description: "La vie prophétique et l'histoire plus large des civilisations musulmanes." },
      es: { name: "Sirah e historia islámica", description: "La vida profética y la historia más amplia de las civilizaciones musulmanas." },
      de: { name: "Sirah und islamische Geschichte", description: "Das prophetische Leben und die weitere Geschichte muslimischer Zivilisationen." },
      ar: { name: "السيرة والتاريخ الإسلامي", description: "الحياة النبوية والتاريخ الأوسع للحضارات الإسلامية." },
      pt: { name: "Sirah e história islâmica", description: "A vida profética e a história mais ampla das civilizações muçulmanas." },
    }),
  },
  {
    id: "classical",
    slug: "classical",
    i18n: defineLocalized({
      en: { name: "Classical Islamic Sciences", description: "Tools of scholarship such as logic, rhetoric and text study." },
      fr: { name: "Sciences islamiques classiques", description: "Outils du savoir : logique, rhétorique et étude des textes." },
      es: { name: "Ciencias islámicas clásicas", description: "Herramientas del saber: lógica, retórica y estudio de textos." },
      de: { name: "Klassische islamische Wissenschaften", description: "Gelehrsamkeitswerkzeuge wie Logik, Rhetorik und Textstudium." },
      ar: { name: "العلوم الإسلامية الكلاسيكية", description: "أدوات التحصيل مثل المنطق والبلاغة ودراسة النصوص." },
      pt: { name: "Ciências islâmicas clássicas", description: "Ferramentas do saber: lógica, retórica e estudo de textos." },
    }),
  },
  {
    id: "ethics",
    slug: "ethics",
    i18n: defineLocalized({
      en: { name: "Islamic Ethics & Spirituality", description: "Character, manners and the inner work of the heart." },
      fr: { name: "Éthique et spiritualité islamiques", description: "Caractère, bienséance et travail intérieur du cœur." },
      es: { name: "Ética y espiritualidad islámicas", description: "Carácter, modales y trabajo interior del corazón." },
      de: { name: "Islamische Ethik und Spiritualität", description: "Charakter, Anstand und die innere Arbeit des Herzens." },
      ar: { name: "الأخلاق والروحانية الإسلامية", description: "الخلق والآداب والعمل الباطني للقلب." },
      pt: { name: "Ética e espiritualidade islâmicas", description: "Caráter, modos e o trabalho interior do coração." },
    }),
  },
  {
    id: "contemporary",
    slug: "contemporary",
    i18n: defineLocalized({
      en: { name: "Islam & Contemporary Life", description: "Faith, family, work and ethical questions in today's world." },
      fr: { name: "Islam et vie contemporaine", description: "Foi, famille, travail et questions éthiques dans le monde actuel." },
      es: { name: "Islam y vida contemporánea", description: "Fe, familia, trabajo y cuestiones éticas en el mundo actual." },
      de: { name: "Islam und Gegenwart", description: "Glaube, Familie, Arbeit und ethische Fragen in der heutigen Welt." },
      ar: { name: "الإسلام والحياة المعاصرة", description: "الإيمان والأسرة والعمل والأسئلة الأخلاقية في عالم اليوم." },
      pt: { name: "Islão e vida contemporânea", description: "Fé, família, trabalho e questões éticas no mundo atual." },
    }),
  },
];
