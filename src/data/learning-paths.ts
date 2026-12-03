import { defineLocalized, type LearningPath } from "./types";

export const learningPaths: LearningPath[] = [
  {
    slug: "foundations-of-recitation",
    courseSlugs: ["quran-reading-foundations", "tajweed-foundations", "arabic-for-beginners"],
    i18n: defineLocalized({
      en: {
        title: "Foundations of Recitation",
        summary: "For learners beginning with the Quran who also want a usable base in Arabic.",
        description: [
          "This route starts with reading, adds Tajweed and then introduces everyday Arabic.",
          "It is suitable for children and adults who prefer a gradual, supported start.",
        ],
      },
      fr: {
        title: "Fondations de la récitation",
        summary: "Pour ceux qui commencent le Coran et souhaitent aussi une base utile en arabe.",
        description: [
          "Ce parcours commence par la lecture, ajoute le Tajweed puis introduit l'arabe courant.",
          "Il convient aux enfants et aux adultes qui préfèrent un début progressif et accompagné.",
        ],
      },
      es: {
        title: "Fundamentos de la recitación",
        summary: "Para quienes empiezan con el Corán y también quieren una base útil de árabe.",
        description: [
          "Esta ruta empieza con la lectura, añade Tajweed y luego introduce el árabe cotidiano.",
          "Es adecuada para niños y adultos que prefieren un inicio gradual y acompañado.",
        ],
      },
      de: {
        title: "Grundlagen der Rezitation",
        summary: "Für Lernende, die mit dem Koran beginnen und zugleich eine nützliche Arabischbasis möchten.",
        description: [
          "Dieser Weg beginnt mit dem Lesen, fügt Tajweed hinzu und führt dann in alltägliches Arabisch ein.",
          "Er eignet sich für Kinder und Erwachsene, die einen allmählichen, begleiteten Start bevorzugen.",
        ],
      },
      ar: {
        title: "أساسيات التلاوة",
        summary: "للمبتدئين مع القرآن الذين يريدون أيضاً أساساً عملياً في العربية.",
        description: [
          "يبدأ هذا المسار بالقراءة، ثم يضيف التجويد، ثم يقدّم العربية اليومية.",
          "يناسب الأطفال والبالغين الذين يفضلون بداية تدريجية ومدعومة.",
        ],
      },
      pt: {
        title: "Fundamentos da recitação",
        summary: "Para quem começa com o Corão e também quer uma base útil de árabe.",
        description: [
          "Este percurso começa pela leitura, acrescenta Tajweed e depois introduz o árabe cotidiano.",
          "É adequado para crianças e adultos que preferem um início gradual e acompanhado.",
        ],
      },
    }),
  },
  {
    slug: "understanding-the-sources",
    courseSlugs: ["arabic-for-beginners", "introduction-to-hadith", "fiqh-of-worship"],
    i18n: defineLocalized({
      en: {
        title: "Understanding the Sources",
        summary: "A route for learners who want to read foundational texts with more confidence.",
        description: [
          "Language work leads into selected hadith and then into practical acts of worship.",
          "The sequence is intentionally short so learners can feel progress without rushing.",
        ],
      },
      fr: {
        title: "Comprendre les sources",
        summary: "Un parcours pour ceux qui veulent lire des textes fondamentaux avec plus d'assurance.",
        description: [
          "Le travail linguistique mène à des hadith choisis, puis aux actes d'adoration pratiques.",
          "La suite est volontairement courte pour permettre un progrès tangible sans précipitation.",
        ],
      },
      es: {
        title: "Comprender las fuentes",
        summary: "Una ruta para quienes quieren leer textos fundamentales con más confianza.",
        description: [
          "El trabajo lingüístico conduce a hadices seleccionados y después a los actos prácticos de adoración.",
          "La secuencia es deliberadamente breve para notar progreso sin prisas.",
        ],
      },
      de: {
        title: "Die Quellen verstehen",
        summary: "Ein Weg für Lernende, die grundlegende Texte sicherer lesen möchten.",
        description: [
          "Spracharbeit führt zu ausgewählten Hadithen und danach zu praktischen Gottesdiensten.",
          "Die Folge ist bewusst kurz, damit Fortschritt ohne Hetze spürbar wird.",
        ],
      },
      ar: {
        title: "فهم المصادر",
        summary: "مسار لمن يريد قراءة النصوص الأساسية بثقة أكبر.",
        description: [
          "يمهّد العمل اللغوي للاطلاع على أحاديث مختارة، ثم على العبادات العملية.",
          "التسلسل قصير عن قصد حتى يشعر المتعلّم بالتقدّم دون استعجال.",
        ],
      },
      pt: {
        title: "Compreender as fontes",
        summary: "Um percurso para quem quer ler textos fundamentais com mais confiança.",
        description: [
          "O trabalho linguístico leva a hadith selecionados e depois aos atos práticos de adoração.",
          "A sequência é deliberadamente curta para permitir progresso sem pressa.",
        ],
      },
    }),
  },
  {
    slug: "knowledge-and-character",
    courseSlugs: ["islamic-beliefs-introduction", "seerah-journey", "ethics-and-character", "faith-and-modern-life"],
    i18n: defineLocalized({
      en: {
        title: "Knowledge and Character",
        summary: "For learners connecting what they believe with how they live.",
        description: [
          "Beliefs, Seerah, ethics and contemporary questions are explored as one conversation.",
          "This route works well for adults and older students who enjoy discussion.",
        ],
      },
      fr: {
        title: "Savoir et caractère",
        summary: "Pour ceux qui relient ce qu'ils croient à la façon dont ils vivent.",
        description: [
          "Croyances, Sirah, éthique et questions contemporaines forment un même échange.",
          "Ce parcours convient aux adultes et aux étudiants plus âgés qui aiment discuter.",
        ],
      },
      es: {
        title: "Conocimiento y carácter",
        summary: "Para quienes conectan lo que creen con cómo viven.",
        description: [
          "Creencias, Sirah, ética y cuestiones contemporáneas se tratan como una misma conversación.",
          "Esta ruta funciona bien con adultos y estudiantes mayores que disfrutan del diálogo.",
        ],
      },
      de: {
        title: "Wissen und Charakter",
        summary: "Für Lernende, die Glauben und Lebensführung miteinander verbinden möchten.",
        description: [
          "Glaubenslehren, Sirah, Ethik und Gegenwartsfragen werden als ein Gespräch behandelt.",
          "Dieser Weg eignet sich für Erwachsene und ältere Schüler, die gern diskutieren.",
        ],
      },
      ar: {
        title: "العلم والخلق",
        summary: "لمن يربطون بين ما يؤمنون به وطريقة عيشهم.",
        description: [
          "تُتناول العقيدة والسيرة والأخلاق والقضايا المعاصرة في حوار واحد.",
          "يناسب هذا المسار البالغين والطلاب الأكبر سناً الذين يحبون النقاش.",
        ],
      },
      pt: {
        title: "Conhecimento e caráter",
        summary: "Para quem liga o que crê à forma como vive.",
        description: [
          "Crenças, Sirah, ética e questões contemporâneas são tratadas como uma única conversa.",
          "Este percurso funciona bem para adultos e alunos mais velhos que gostam de dialogar.",
        ],
      },
    }),
  },
];
