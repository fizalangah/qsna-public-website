import { defineLocalized, type Course } from "./types";

export const courses: Course[] = [
  {
    slug: "quran-reading-foundations",
    categoryId: "quran",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: true,
    i18n: defineLocalized({
      en: {
        title: "Quran Reading Foundations",
        summary: "A gentle start with the alphabet, joined letters and confident recitation.",
        description: [
          "Build recognition of letter shapes and sounds before moving into short passages of the Quran.",
          "Lessons move slowly, with repeated listening and individual correction.",
        ],
        outcomes: ["Recognise and read common letter forms", "Recite short passages with growing confidence"],
      },
      fr: {
        title: "Fondamentaux de la lecture du Coran",
        summary: "Un début en douceur avec l'alphabet, les lettres liées et une récitation assurée.",
        description: [
          "Apprenez à reconnaître les formes et les sons des lettres avant de passer à de courts passages du Coran.",
          "Les leçons avancent lentement, avec écoute répétée et correction individuelle.",
        ],
        outcomes: ["Reconnaître et lire les formes courantes des lettres", "Réciter de courts passages avec plus d'assurance"],
      },
      es: {
        title: "Fundamentos de la lectura del Corán",
        summary: "Un inicio suave con el alfabeto, las letras unidas y una recitación segura.",
        description: [
          "Reconoce las formas y los sonidos de las letras antes de pasar a pasajes breves del Corán.",
          "Las lecciones avanzan despacio, con escucha repetida y corrección individual.",
        ],
        outcomes: ["Reconocer y leer las formas habituales de las letras", "Recitar pasajes breves con mayor seguridad"],
      },
      de: {
        title: "Grundlagen der Koranlesung",
        summary: "Ein sanfter Einstieg in Alphabet, verbundene Buchstaben und sichere Rezitation.",
        description: [
          "Erkenne Buchstabenformen und -laute, bevor du zu kurzen Abschnitten des Korans übergehst.",
          "Die Stunden schreiten langsam voran, mit wiederholtem Hören und individueller Korrektur.",
        ],
        outcomes: ["Häufige Buchstabenformen erkennen und lesen", "Kurze Abschnitte mit wachsender Sicherheit rezitieren"],
      },
      ar: {
        title: "أساسيات قراءة القرآن",
        summary: "بداية لطيفة مع الحروف وطريقة وصلها والتلاوة الواثقة.",
        description: [
          "تعرّف على أشكال الحروف وأصواتها قبل الانتقال إلى مقاطع قصيرة من القرآن.",
          "تسير الدروس ببطء، مع استماع متكرر وتصحيح فردي.",
        ],
        outcomes: ["التعرّف على أشكال الحروف الشائعة وقراءتها", "تلاوة مقاطع قصيرة بثقة متزايدة"],
      },
      pt: {
        title: "Fundamentos da leitura do Corão",
        summary: "Um começo suave com o alfabeto, as letras ligadas e uma recitação confiante.",
        description: [
          "Reconheça formas e sons das letras antes de passar a trechos curtos do Corão.",
          "As aulas avançam devagar, com audição repetida e correção individual.",
        ],
        outcomes: ["Reconhecer e ler formas comuns das letras", "Recitar trechos curtos com crescente confiança"],
      },
    }),
  },
  {
    slug: "tajweed-foundations",
    categoryId: "quran",
    level: "intermediate",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: true,
    i18n: defineLocalized({
      en: {
        title: "Tajweed Foundations",
        summary: "Listen closely to articulation, length and stopping so recitation becomes more precise.",
        description: [
          "Practise the main rules of recitation with short, familiar passages.",
          "Your teacher focuses on the sounds that need the most attention.",
        ],
        outcomes: ["Apply core Tajweed rules in short passages", "Hear and correct common recitation patterns"],
      },
      fr: {
        title: "Fondamentaux du Tajweed",
        summary: "Écoutez attentivement l'articulation, la longueur et les arrêts pour une récitation plus précise.",
        description: [
          "Pratiquez les règles principales de la récitation sur des passages courts et familiers.",
          "L'enseignant se concentre sur les sons qui demandent le plus d'attention.",
        ],
        outcomes: ["Appliquer les règles essentielles du Tajweed", "Repérer et corriger les schémas fréquents de récitation"],
      },
      es: {
        title: "Fundamentos de Tajweed",
        summary: "Escucha con atención la articulación, la extensión y las pausas para una recitación más precisa.",
        description: [
          "Practica las reglas principales de la recitación con pasajes breves y conocidos.",
          "El profesor se centra en los sonidos que requieren más atención.",
        ],
        outcomes: ["Aplicar las reglas básicas de Tajweed", "Detectar y corregir patrones comunes de recitación"],
      },
      de: {
        title: "Grundlagen des Tajweed",
        summary: "Achte auf Artikulation, Dehnung und Pausen für eine präzisere Rezitation.",
        description: [
          "Übe die wichtigsten Rezitationsregeln an kurzen, vertrauten Abschnitten.",
          "Die Lehrkraft konzentriert sich auf die Laute, die besondere Aufmerksamkeit brauchen.",
        ],
        outcomes: ["Grundregeln des Tajweed in kurzen Abschnitten anwenden", "Häufige Rezitationsmuster hören und korrigieren"],
      },
      ar: {
        title: "أساسيات التجويد",
        summary: "أنصت جيداً إلى المخارج والمدود والوقف لتكون التلاوة أدق.",
        description: [
          "تدرّب على القواعد الأساسية للتلاوة في مقاطع قصيرة ومألوفة.",
          "يركّز المعلّم على الأصوات التي تحتاج إلى أكبر قدر من العناية.",
        ],
        outcomes: ["تطبيق قواعد التجويد الأساسية في مقاطع قصيرة", "سماع الأنماط الشائعة في التلاوة وتصحيحها"],
      },
      pt: {
        title: "Fundamentos de Tajweed",
        summary: "Ouça com atenção a articulação, o alongamento e as pausas para uma recitação mais precisa.",
        description: [
          "Pratique as regras principais da recitação em trechos curtos e familiares.",
          "O professor concentra-se nos sons que precisam de mais atenção.",
        ],
        outcomes: ["Aplicar regras essenciais de Tajweed em trechos curtos", "Detetar e corrigir padrões comuns de recitação"],
      },
    }),
  },
  {
    slug: "arabic-for-beginners",
    categoryId: "arabic",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: true,
    i18n: defineLocalized({
      en: {
        title: "Arabic for Beginners",
        summary: "Read, write and use everyday Arabic in short, practical lessons.",
        description: [
          "Start with sounds and scripts, then build useful vocabulary for greetings, family and study.",
          "Speaking practice is kept low-pressure and closely guided.",
        ],
        outcomes: ["Read simple Arabic sentences", "Hold a short beginner-level conversation"],
      },
      fr: {
        title: "L'arabe pour débutants",
        summary: "Lisez, écrivez et utilisez l'arabe courant dans des leçons courtes et pratiques.",
        description: [
          "Commencez par les sons et l'écriture, puis construisez un vocabulaire utile pour les salutations, la famille et l'étude.",
          "La pratique orale reste bienveillante et guidée.",
        ],
        outcomes: ["Lire des phrases simples en arabe", "Soutenir une courte conversation de niveau débutant"],
      },
      es: {
        title: "Árabe para principiantes",
        summary: "Lee, escribe y usa el árabe cotidiano en lecciones breves y prácticas.",
        description: [
          "Empieza con los sonidos y la escritura, y luego crea vocabulario útil para saludos, familia y estudio.",
          "La práctica oral es relajada y está muy guiada.",
        ],
        outcomes: ["Leer oraciones sencillas en árabe", "Mantener una breve conversación de nivel inicial"],
      },
      de: {
        title: "Arabisch für Anfänger",
        summary: "Lies, schreibe und nutze alltägliches Arabisch in kurzen, praktischen Stunden.",
        description: [
          "Beginne mit Lauten und Schrift und baue dann nützlichen Wortschatz für Begrüßung, Familie und Studium auf.",
          "Sprechübungen bleiben entspannt und eng begleitet.",
        ],
        outcomes: ["Einfache arabische Sätze lesen", "Ein kurzes Gespräch auf Anfängerniveau führen"],
      },
      ar: {
        title: "العربية للمبتدئين",
        summary: "اقرأ واكتُب واستخدم العربية اليومية في دروس قصيرة وعملية.",
        description: [
          "ابدأ بالأصوات والحروف، ثم ابنِ مفردات مفيدة للتحية والأسرة والدراسة.",
          "تبقى التدريبات الشفوية خفيفة وموجّهة عن قرب.",
        ],
        outcomes: ["قراءة جمل عربية بسيطة", "إجراء محادثة قصيرة في مستوى المبتدئ"],
      },
      pt: {
        title: "Árabe para iniciantes",
        summary: "Leia, escreva e use o árabe cotidiano em aulas curtas e práticas.",
        description: [
          "Comece pelos sons e pela escrita e depois construa vocabulário útil para saudações, família e estudo.",
          "A prática oral é descontraída e bem orientada.",
        ],
        outcomes: ["Ler frases simples em árabe", "Manter uma breve conversa de nível inicial"],
      },
    }),
  },
  {
    slug: "introduction-to-hadith",
    categoryId: "hadith",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: false,
    i18n: defineLocalized({
      en: {
        title: "Introduction to Hadith",
        summary: "Read selected reports with attention to meaning, context and respectful language.",
        description: [
          "Learn how a hadith is presented, what its context can add and how to ask careful questions.",
          "Texts are selected for clarity and discussed at a measured pace.",
        ],
        outcomes: ["Describe the basic structure of a hadith", "Reflect on one teaching with proper context"],
      },
      fr: {
        title: "Introduction au hadith",
        summary: "Lisez des récits choisis en prêtant attention au sens, au contexte et à la langue respectueuse.",
        description: [
          "Découvrez comment un hadith est présenté, ce que son contexte apporte et comment poser des questions précises.",
          "Les textes sont choisis pour leur clarté et étudiés à un rythme mesuré.",
        ],
        outcomes: ["Décrire la structure de base d'un hadith", "Réfléchir à un enseignement dans son contexte"],
      },
      es: {
        title: "Introducción a los hadices",
        summary: "Lee relatos seleccionados atendiendo al significado, el contexto y el lenguaje respetuoso.",
        description: [
          "Aprende cómo se presenta un hadiz, qué aporta su contexto y cómo formular preguntas cuidadosas.",
          "Los textos se eligen por su claridad y se comentan con calma.",
        ],
        outcomes: ["Describir la estructura básica de un hadiz", "Reflexionar sobre una enseñanza con su contexto"],
      },
      de: {
        title: "Einführung in den Hadith",
        summary: "Lies ausgewählte Berichte mit Blick auf Bedeutung, Kontext und respektvolle Sprache.",
        description: [
          "Lerne, wie ein Hadith dargestellt wird, was sein Kontext beiträgt und wie man sorgfältig fragt.",
          "Die Texte sind klar gewählt und werden in ruhigem Tempo besprochen.",
        ],
        outcomes: ["Die Grundstruktur eines Hadith beschreiben", "Eine Lehre mit ihrem Kontext bedenken"],
      },
      ar: {
        title: "مقدمة في الحديث",
        summary: "اقرأ نصوصاً مختارة مع الاهتمام بالمعنى والسياق واللغة المحترمة.",
        description: [
          "تعرّف على كيفية عرض الحديث، وما يضيفه سياقه، وكيف تطرح أسئلة دقيقة.",
          "تُختار النصوص لوضوحها وتُناقش بوتيرة هادئة.",
        ],
        outcomes: ["وصف البنية الأساسية للحديث", "التأمل في فائدة مع مراعاة سياقها"],
      },
      pt: {
        title: "Introdução ao Hadith",
        summary: "Leia relatos selecionados com atenção ao significado, ao contexto e à linguagem respeitosa.",
        description: [
          "Aprenda como um hadith é apresentado, o que o contexto acrescenta e como fazer perguntas cuidadosas.",
          "Os textos são escolhidos pela clareza e discutidos com calma.",
        ],
        outcomes: ["Descrever a estrutura básica de um hadith", "Refletir sobre um ensinamento com o devido contexto"],
      },
    }),
  },
  {
    slug: "fiqh-of-worship",
    categoryId: "fiqh",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: false,
    i18n: defineLocalized({
      en: {
        title: "Fiqh of Worship",
        summary: "Understand the shape, purpose and practical details of daily acts of worship.",
        description: [
          "Work through purification, prayer and fasting in a clear, beginner-friendly order.",
          "Discussion stays practical and avoids claims beyond the taught material.",
        ],
        outcomes: ["Describe the main steps of common acts of worship", "Ask focused questions about daily practice"],
      },
      fr: {
        title: "Le fiqh de l'adoration",
        summary: "Comprenez la forme, le but et les détails pratiques des actes d'adoration quotidiens.",
        description: [
          "Étudiez la purification, la prière et le jeûne dans un ordre clair et accessible aux débutants.",
          "Les échanges restent pratiques et évitent toute affirmation hors du contenu enseigné.",
        ],
        outcomes: ["Décrire les étapes principales des actes d'adoration courants", "Poser des questions précises sur la pratique quotidienne"],
      },
      es: {
        title: "Fiqh de la adoración",
        summary: "Comprende la forma, el propósito y los detalles prácticos de los actos diarios de adoración.",
        description: [
          "Estudia la purificación, la oración y el ayuno en un orden claro y apto para principiantes.",
          "El diálogo se mantiene práctico y evita afirmaciones fuera del material enseñado.",
        ],
        outcomes: ["Describir los pasos principales de los actos comunes de adoración", "Hacer preguntas concretas sobre la práctica diaria"],
      },
      de: {
        title: "Fiqh der Anbetung",
        summary: "Verstehe Form, Zweck und praktische Details der täglichen Gottesdienste.",
        description: [
          "Gehe Reinigung, Gebet und Fasten in einer klaren, anfängerfreundlichen Reihenfolge durch.",
          "Die Gespräche bleiben praktisch und machen keine Aussagen über den Lehrstoff hinaus.",
        ],
        outcomes: ["Die wichtigsten Schritte häufiger Gottesdienste beschreiben", "Gezielte Fragen zur täglichen Praxis stellen"],
      },
      ar: {
        title: "فقه العبادات",
        summary: "افهم صورة العبادات اليومية وغايتها وتفاصيلها العملية.",
        description: [
          "تدرّب على الطهارة والصلاة والصيام بترتيب واضح ومناسب للمبتدئين.",
          "يبقى النقاش عملياً ولا يتجاوز المادة المُدرَّسة.",
        ],
        outcomes: ["وصف الخطوات الرئيسية للعبادات الشائعة", "طرح أسئلة مركّزة حول الممارسة اليومية"],
      },
      pt: {
        title: "Fiqh da adoração",
        summary: "Compreenda a forma, o propósito e os detalhes práticos dos atos diários de adoração.",
        description: [
          "Estude a purificação, a oração e o jejum numa ordem clara e adequada a iniciantes.",
          "A discussão mantém-se prática e evita afirmações além do material ensinado.",
        ],
        outcomes: ["Descrever os passos principais dos atos comuns de adoração", "Fazer perguntas focadas sobre a prática diária"],
      },
    }),
  },
  {
    slug: "islamic-beliefs-introduction",
    categoryId: "aqeedah",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: false,
    i18n: defineLocalized({
      en: {
        title: "Islamic Beliefs Introduction",
        summary: "A calm introduction to core beliefs and the questions beginners often ask.",
        description: [
          "Explore foundational ideas in plain language, with room for honest questions.",
          "The emphasis is on clarity and respectful discussion rather than memorised formulas.",
        ],
        outcomes: ["Name the main areas of Islamic belief", "Explain one idea in your own words"],
      },
      fr: {
        title: "Introduction aux croyances islamiques",
        summary: "Une introduction sereine aux croyances essentielles et aux questions fréquentes des débutants.",
        description: [
          "Découvrez les idées fondamentales en langage simple, avec place aux questions sincères.",
          "L'accent est mis sur la clarté et le dialogue respectueux, pas sur des formules mémorisées.",
        ],
        outcomes: ["Nommer les grands domaines de la croyance islamique", "Expliquer une idée avec ses propres mots"],
      },
      es: {
        title: "Introducción a las creencias islámicas",
        summary: "Una introducción serena a las creencias esenciales y a las preguntas habituales de quienes empiezan.",
        description: [
          "Explora ideas fundamentales con lenguaje sencillo y espacio para preguntas sinceras.",
          "El énfasis está en la claridad y el diálogo respetuoso, no en fórmulas memorizadas.",
        ],
        outcomes: ["Nombrar las áreas principales de la creencia islámica", "Explicar una idea con tus propias palabras"],
      },
      de: {
        title: "Einführung in islamische Glaubenslehren",
        summary: "Eine ruhige Einführung in zentrale Glaubensaussagen und typische Anfängerfragen.",
        description: [
          "Erkunde grundlegende Ideen in klarer Sprache – mit Raum für ehrliche Fragen.",
          "Der Schwerpunkt liegt auf Klarheit und respektvollem Gespräch statt auswendig gelernter Formeln.",
        ],
        outcomes: ["Die Hauptbereiche islamischen Glaubens benennen", "Eine Idee mit eigenen Worten erklären"],
      },
      ar: {
        title: "مقدمة في العقائد الإسلامية",
        summary: "مقدمة هادئة للعقائد الأساسية وللأسئلة التي يشيع طرحها في البداية.",
        description: [
          "استكشف الأفكار الأساسية بلغة بسيطة، مع مساحة للأسئلة الصادقة.",
          "التركيز على الوضوح والحوار المحترم لا على الصيغ المحفوظة.",
        ],
        outcomes: ["تسمية المجالات الرئيسية للعقيدة الإسلامية", "شرح فكرة بكلماتك الخاصة"],
      },
      pt: {
        title: "Introdução às crenças islámicas",
        summary: "Uma introdução serena às crenças essenciais e às perguntas frequentes de quem começa.",
        description: [
          "Explore ideias fundamentais em linguagem simples, com espaço para perguntas sinceras.",
          "O ênfase está na clareza e no diálogo respeitoso, não em fórmulas memorizadas.",
        ],
        outcomes: ["Nomear as áreas principais da crença islâmica", "Explicar uma ideia com as suas palavras"],
      },
    }),
  },
  {
    slug: "seerah-journey",
    categoryId: "seerah",
    level: "intermediate",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: false,
    i18n: defineLocalized({
      en: {
        title: "Seerah Journey",
        summary: "Follow the Prophetic life as a connected story with lessons to reflect on.",
        description: [
          "Move through key moments in a clear chronology, with attention to character and context.",
          "Each session leaves space for questions and careful reflection.",
        ],
        outcomes: ["Outline the main phases of the Prophetic life", "Connect one event to a practical lesson"],
      },
      fr: {
        title: "Parcours dans la Sirah",
        summary: "Suivez la vie prophétique comme un récit lié, portant des leçons à méditer.",
        description: [
          "Parcourez les moments clés dans une chronologie claire, en prêtant attention au caractère et au contexte.",
          "Chaque séance laisse place aux questions et à une réflexion attentive.",
        ],
        outcomes: ["Dégager les grandes phases de la vie prophétique", "Relier un événement à une leçon pratique"],
      },
      es: {
        title: "Recorrido por la Sirah",
        summary: "Sigue la vida profética como una historia conectada, con lecciones para reflexionar.",
        description: [
          "Recorre los momentos clave en una cronología clara, atendiendo al carácter y al contexto.",
          "Cada sesión deja espacio a preguntas y a una reflexión cuidadosa.",
        ],
        outcomes: ["Esbozar las fases principales de la vida profética", "Relacionar un acontecimiento con una lección práctica"],
      },
      de: {
        title: "Sirah-Reise",
        summary: "Folge dem prophetischen Leben als zusammenhängender Geschichte mit Lehren zum Nachdenken.",
        description: [
          "Gehe zentrale Momente in klarer Chronologie durch – mit Blick auf Charakter und Kontext.",
          "Jede Stunde lässt Raum für Fragen und gründliche Reflexion.",
        ],
        outcomes: ["Die Hauptphasen des prophetischen Lebens skizzieren", "Ein Ereignis mit einer praktischen Lehre verbinden"],
      },
      ar: {
        title: "رحلة في السيرة",
        summary: "اتبع الحياة النبوية كقصة مترابطة تحمل دروساً للتأمل.",
        description: [
          "مرّ بالمحطات الرئيسية في تسلسل زمني واضح، مع العناية بالخلق والسياق.",
          "تترك كل حلقة مجالاً للأسئلة والتأمل المتأني.",
        ],
        outcomes: ["تحديد المراحل الرئيسية من الحياة النبوية", "ربط حدث بدرس عملي"],
      },
      pt: {
        title: "Percurso pela Sirah",
        summary: "Siga a vida profética como uma história ligada, com lições para refletir.",
        description: [
          "Percorra os momentos centrais numa cronologia clara, com atenção ao caráter e ao contexto.",
          "Cada aula deixa espaço para perguntas e reflexão cuidadosa.",
        ],
        outcomes: ["Esboçar as fases principais da vida profética", "Relacionar um evento com uma lição prática"],
      },
    }),
  },
  {
    slug: "ethics-and-character",
    categoryId: "ethics",
    level: "beginner",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: true,
    i18n: defineLocalized({
      en: {
        title: "Ethics and Character",
        summary: "Practical manners, honesty and self-reflection for everyday life.",
        description: [
          "Discuss qualities such as patience, sincerity and good conduct through familiar situations.",
          "The aim is small, repeatable habits rather than abstract lists.",
        ],
        outcomes: ["Identify one character habit to practise", "Reflect honestly on a daily interaction"],
      },
      fr: {
        title: "Éthique et caractère",
        summary: "Bienséance, honnêteté et réflexion personnelle pour la vie quotidienne.",
        description: [
          "Discutez de qualités comme la patience, la sincérité et le bon comportement à partir de situations familières.",
          "L'objectif est de petites habitudes répétables, pas des listes abstraites.",
        ],
        outcomes: ["Choisir une habitude de caractère à pratiquer", "Réfléchir honnêtement à une interaction quotidienne"],
      },
      es: {
        title: "Ética y carácter",
        summary: "Modales prácticos, honestidad y reflexión personal para la vida diaria.",
        description: [
          "Comenta cualidades como la paciencia, la sinceridad y el buen trato a partir de situaciones cotidianas.",
          "El objetivo son hábitos pequeños y repetibles, no listas abstractas.",
        ],
        outcomes: ["Elegir un hábito de carácter para practicar", "Reflexionar con honestidad sobre una interacción diaria"],
      },
      de: {
        title: "Ethik und Charakter",
        summary: "Praktischer Anstand, Ehrlichkeit und Selbstreflexion für den Alltag.",
        description: [
          "Sprich über Geduld, Aufrichtigkeit und gutes Verhalten anhand vertrauter Situationen.",
          "Ziel sind kleine, wiederholbare Gewohnheiten statt abstrakter Listen.",
        ],
        outcomes: ["Eine Charaktereigenschaft für die Praxis wählen", "Ehrlich über eine alltägliche Begegnung nachdenken"],
      },
      ar: {
        title: "الأخلاق والسلوك",
        summary: "آداب عملية وصدق وتأمل ذاتي للحياة اليومية.",
        description: [
          "ناقش صفات مثل الصبر والإخلاص وحسن المعاملة من خلال مواقف مألوفة.",
          "الهدف عادات صغيرة قابلة للتكرار لا قوائم مجردة.",
        ],
        outcomes: ["اختيار عادة خلقية لممارستها", "التأمل بصدق في موقف يومي"],
      },
      pt: {
        title: "Ética e caráter",
        summary: "Modos práticos, honestidade e reflexão pessoal para o dia a dia.",
        description: [
          "Discuta qualidades como paciência, sinceridade e bom comportamento em situações familiares.",
          "O objetivo são hábitos pequenos e repetíveis, não listas abstratas.",
        ],
        outcomes: ["Escolher um hábito de caráter para praticar", "Refletir com honestidade sobre uma interação diária"],
      },
    }),
  },
  {
    slug: "faith-and-modern-life",
    categoryId: "contemporary",
    level: "intermediate",
    languages: ["english", "arabic", "urdu"],
    formats: ["one-to-one", "group"],
    featured: false,
    i18n: defineLocalized({
      en: {
        title: "Faith and Modern Life",
        summary: "Bring measured Islamic perspectives to work, family, technology and community.",
        description: [
          "Explore real questions without slogans, using sources and careful discussion.",
          "Sessions are framed as learning conversations, not rulings or advice.",
        ],
        outcomes: ["Frame a modern question clearly", "Distinguish between a source and an opinion"],
      },
      fr: {
        title: "Foi et vie moderne",
        summary: "Des perspectives islamiques mesurées sur le travail, la famille, la technologie et la communauté.",
        description: [
          "Explorez des questions concrètes sans slogans, à partir de sources et d'un dialogue attentif.",
          "Les séances sont des échanges d'apprentissage, pas des décisions ou des conseils personnels.",
        ],
        outcomes: ["Formuler clairement une question moderne", "Distinguer une source d'une opinion"],
      },
      es: {
        title: "Fe y vida moderna",
        summary: "Perspectivas islámicas ponderadas sobre el trabajo, la familia, la tecnología y la comunidad.",
        description: [
          "Explora preguntas reales sin eslóganes, usando fuentes y un diálogo cuidadoso.",
          "Las sesiones son conversaciones de aprendizaje, no dictámenes ni consejos personales.",
        ],
        outcomes: ["Formular con claridad una pregunta moderna", "Distinguir entre una fuente y una opinión"],
      },
      de: {
        title: "Glaube und modernes Leben",
        summary: "Maßvolle islamische Perspektiven zu Arbeit, Familie, Technik und Gemeinschaft.",
        description: [
          "Erkunde echte Fragen ohne Schlagworte – mit Quellen und sorgfältigem Gespräch.",
          "Die Stunden sind Lerngespräche, keine Entscheidungen oder persönlichen Ratschläge.",
        ],
        outcomes: ["Eine moderne Frage klar formulieren", "Zwischen Quelle und Meinung unterscheiden"],
      },
      ar: {
        title: "الإيمان والحياة الحديثة",
        summary: "رؤى إسلامية معتدلة في العمل والأسرة والتقنية والمجتمع.",
        description: [
          "استكشف أسئلة واقعية بلا شعارات، بالاعتماد على المصادر والحوار المتأني.",
          "تُصاغ الحصص كحوارات تعلّمية لا كفتاوى أو نصائح شخصية.",
        ],
        outcomes: ["صياغة سؤال معاصر بوضوح", "التمييز بين المصدر والرأي"],
      },
      pt: {
        title: "Fé e vida moderna",
        summary: "Perspetivas islámicas ponderadas sobre trabalho, família, tecnologia e comunidade.",
        description: [
          "Explore perguntas reais sem slogans, usando fontes e um diálogo cuidadoso.",
          "As aulas são conversas de aprendizagem, não decisões nem conselhos pessoais.",
        ],
        outcomes: ["Formular claramente uma pergunta moderna", "Distinguir entre uma fonte e uma opinião"],
      },
    }),
  },
];
