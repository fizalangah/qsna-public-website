import { defineLocalized, type Article } from "./types";

export const articles: Article[] = [
  {
    slug: "starting-your-quran-journey",
    category: "quran",
    i18n: defineLocalized({
      en: {
        title: "Starting your Quran journey with a clear first step",
        excerpt: "A practical way to choose where to begin without comparing yourself to anyone else.",
        body: [
          "Many learners begin with a simple question: should I focus on reading, recitation or understanding? A short conversation about your current level usually answers that faster than trying every course at once.",
          "Choose one small aim for the first month. Consistent, supported practice tends to matter more than an ambitious plan that is difficult to keep.",
        ],
      },
      fr: {
        title: "Commencer son parcours avec le Coran par une première étape claire",
        excerpt: "Une façon pratique de choisir son point de départ sans se comparer aux autres.",
        body: [
          "De nombreux apprenants se demandent s'ils doivent travailler la lecture, la récitation ou la compréhension. Une courte discussion sur votre niveau actuel répond souvent plus vite que d'essayer tous les cours à la fois.",
          "Choisissez un petit objectif pour le premier mois. Une pratique régulière et accompagnée compte plus qu'un plan ambitieux difficile à tenir.",
        ],
      },
      es: {
        title: "Empezar tu recorrido con el Corán con un primer paso claro",
        excerpt: "Una forma práctica de elegir por dónde empezar sin compararte con nadie.",
        body: [
          "Muchos alumnos se preguntan si deben centrarse en la lectura, la recitación o la comprensión. Una breve conversación sobre tu nivel actual suele responder antes que probar todos los cursos a la vez.",
          "Elige un objetivo pequeño para el primer mes. La práctica constante y acompañada importa más que un plan ambicioso difícil de mantener.",
        ],
      },
      de: {
        title: "Der Koranweg mit einem klaren ersten Schritt beginnen",
        excerpt: "Ein praktischer Weg, den Einstieg zu wählen, ohne sich mit anderen zu vergleichen.",
        body: [
          "Viele Lernende fragen sich, ob sie Lesen, Rezitation oder Verständnis zuerst üben sollen. Ein kurzes Gespräch über den aktuellen Stand klärt das meist schneller als alle Kurse gleichzeitig auszuprobieren.",
          "Wähle ein kleines Ziel für den ersten Monat. Beständige, begleitete Praxis wirkt mehr als ein ehrgeiziger Plan, der schwer haltbar ist.",
        ],
      },
      ar: {
        title: "ابدأ رحلتك مع القرآن بخطوة أولى واضحة",
        excerpt: "طريقة عملية لاختيار نقطة البداية دون مقارنة نفسك بالآخرين.",
        body: [
          "كثير من المتعلمين يتساءلون: هل أركّز على القراءة أم التلاوة أم الفهم؟ غالباً يجيب حديث قصير عن مستواك الحالي أسرع من تجربة كل الدورات مرة واحدة.",
          "اختر هدفاً صغيراً للشهر الأول. الممارسة المنتظمة المدعومة أهم من خطة طموح يصعب الالتزام بها.",
        ],
      },
      pt: {
        title: "Comece o seu percurso com o Corão com um passo claro",
        excerpt: "Uma forma prática de escolher por onde começar sem se comparar com ninguém.",
        body: [
          "Muitos alunos perguntam se devem focar a leitura, a recitação ou a compreensão. Uma conversa breve sobre o seu nível atual costuma responder mais depressa do que experimentar todos os cursos de uma vez.",
          "Escolha um pequeno objetivo para o primeiro mês. A prática constante e acompanhada importa mais do que um plano ambicioso difícil de manter.",
        ],
      },
    }),
  },
  {
    slug: "why-arabic-supports-quran-study",
    category: "arabic",
    i18n: defineLocalized({
      en: {
        title: "How Arabic study supports Quran understanding",
        excerpt: "A little vocabulary and grammar can change how a passage feels when you read it.",
        body: [
          "You do not need to master the whole language before benefiting from it. Recognising recurring words and sentence patterns can make recitation feel less distant.",
          "A gentle Arabic course alongside Quran study often gives learners a sense that the text is speaking more clearly to them.",
        ],
      },
      fr: {
        title: "Comment l'étude de l'arabe soutient la compréhension du Coran",
        excerpt: "Un peu de vocabulaire et de grammaire peut transformer la lecture d'un passage.",
        body: [
          "Il n'est pas nécessaire de maîtriser toute la langue pour en tirer profit. Reconnaître les mots et les structures fréquents rend la récitation moins lointaine.",
          "Un cours d'arabe doux, parallèle à l'étude du Coran, donne souvent l'impression que le texte parle plus clairement.",
        ],
      },
      es: {
        title: "Cómo el estudio del árabe apoya la comprensión del Corán",
        excerpt: "Un poco de vocabulario y gramática puede cambiar la lectura de un pasaje.",
        body: [
          "No hace falta dominar toda la lengua para beneficiarse de ella. Reconocer palabras y estructuras frecuentes hace que la recitación resulte menos lejana.",
          "Un curso de árabe suave junto al estudio del Corán suele dar la sensación de que el texto habla con más claridad.",
        ],
      },
      de: {
        title: "Wie Arabischstudium das Koranverständnis unterstützt",
        excerpt: "Etwas Wortschatz und Grammatik verändern, wie sich ein Abschnitt beim Lesen anfühlt.",
        body: [
          "Du musst nicht die ganze Sprache beherrschen, um davon zu profitieren. Wiederkehrende Wörter und Satzmuster zu erkennen, macht Rezitation weniger fern.",
          "Ein sanfter Arabischkurs parallel zum Koranstudium lässt den Text oft klarer sprechen.",
        ],
      },
      ar: {
        title: "كيف تدعم دراسة العربية فهم القرآن",
        excerpt: "قليل من المفردات والنحو قد يغيّر إحساسك وأنت تقرأ المقطع.",
        body: [
          "لا تحتاج إلى إتقان اللغة كلها لتستفيد منها. التعرّف على الكلمات والتراكيب المتكررة يجعل التلاوة أقرب وأقل غموضاً.",
          "دراسة عربية لطيفة إلى جانب القرآن تجعل النص غالباً أشد وضوحاً للمتعلّم.",
        ],
      },
      pt: {
        title: "Como o estudo do árabe apoia a compreensão do Corão",
        excerpt: "Um pouco de vocabulário e gramática pode mudar a forma de ler uma passagem.",
        body: [
          "Não é preciso dominar toda a língua para beneficiar dela. Reconhecer palavras e estruturas recorrentes torna a recitação menos distante.",
          "Um curso de árabe suave em paralelo com o estudo do Corão costuma dar a sensação de que o texto fala com mais clareza.",
        ],
      },
    }),
  },
  {
    slug: "a-simple-weekly-revision-rhythm",
    category: "resources",
    i18n: defineLocalized({
      en: {
        title: "A simple weekly revision rhythm",
        excerpt: "Short, repeated reviews are easier to keep than occasional long sessions.",
        body: [
          "After a lesson, write down one thing that felt clear and one thing that did not. Return to those notes twice during the week in five-minute slots.",
          "The aim is familiarity, not perfection. Repetition in small doses gives the teacher something concrete to build on next time.",
        ],
      },
      fr: {
        title: "Un rythme de révision hebdomadaire simple",
        excerpt: "De courts retours répétés sont plus faciles à tenir que de longues séances occasionnelles.",
        body: [
          "Après une leçon, notez une chose claire et une chose qui ne l'était pas. Revenez à ces notes deux fois dans la semaine, par tranches de cinq minutes.",
          "L'objectif est la familiarité, pas la perfection. Une répétition courte donne à l'enseignant un point concret pour la suite.",
        ],
      },
      es: {
        title: "Un ritmo semanal de repaso sencillo",
        excerpt: "Los repasos breves y repetidos son más fáciles de mantener que las sesiones largas esporádicas.",
        body: [
          "Tras una lección, anota algo que te quedó claro y algo que no. Vuelve a esas notas dos veces por semana en momentos de cinco minutos.",
          "El objetivo es la familiaridad, no la perfección. La repetición breve da al profesor un punto concreto para la próxima clase.",
        ],
      },
      de: {
        title: "Ein einfacher wöchentlicher Wiederholungsrhythmus",
        excerpt: "Kurze, wiederholte Durchgänge sind leichter haltbar als gelegentliche lange Einheiten.",
        body: [
          "Schreibe nach einer Stunde eine Sache auf, die klar war, und eine, die es nicht war. Gehe zweimal pro Woche für fünf Minuten auf diese Notizen zurück.",
          "Ziel ist Vertrautheit, nicht Perfektion. Kurze Wiederholung gibt der Lehrkraft einen konkreten Anhaltspunkt.",
        ],
      },
      ar: {
        title: "إيقاع بسيط للمراجعة الأسبوعية",
        excerpt: "المراجعات القصيرة المتكررة أسهل في الاستمرار من الجلسات الطويلة النادرة.",
        body: [
          "بعد الحصة، اكتب شيئاً بدا واضحاً وشيئاً لم يبدُ كذلك. عد إلى هذه الملاحظات مرتين في الأسبوع في فترات خمس دقائق.",
          "الهدف الألفة لا الكمال. التكرار القصير يمنح المعلّم نقطة ملموسة للبناء عليها.",
        ],
      },
      pt: {
        title: "Um ritmo semanal simples de revisão",
        excerpt: "Revisões curtas e repetidas são mais fáceis de manter do que sessões longas ocasionais.",
        body: [
          "Depois de uma aula, anote algo que ficou claro e algo que não ficou. Volte a essas notas duas vezes por semana em intervalos de cinco minutos.",
          "O objetivo é a familiaridade, não a perfeição. A repetição breve dá ao professor um ponto concreto para a próxima aula.",
        ],
      },
    }),
  },
  {
    slug: "asking-good-questions-in-class",
    category: "resources",
    i18n: defineLocalized({
      en: {
        title: "Asking good questions in an online class",
        excerpt: "A few small habits make it much easier to get the help you need.",
        body: [
          "Try to name the exact moment where you became unsure. A short question such as 'why this sound here?' is more useful than 'I do not understand anything'.",
          "If you need a moment, say so. A pause for thought is part of learning, not an interruption.",
        ],
      },
      fr: {
        title: "Poser de bonnes questions en classe en ligne",
        excerpt: "Quelques petites habitudes rendent l'aide reçue plus efficace.",
        body: [
          "Nommez le moment précis où vous avez cessé de comprendre. « Pourquoi ce son ici ? » est plus utile que « je ne comprends rien ».",
          "Si vous avez besoin d'un instant, dites-le. Une pause de réflexion fait partie de l'apprentissage, pas d'une interruption.",
        ],
      },
      es: {
        title: "Hacer buenas preguntas en una clase online",
        excerpt: "Unos hábitos sencillos facilitan mucho conseguir la ayuda que necesitas.",
        body: [
          "Intenta señalar el momento exacto en que dejó de estar claro. «¿Por qué este sonido aquí?» es más útil que «no entiendo nada».",
          "Si necesitas un momento, dilo. Una pausa para pensar forma parte del aprendizaje, no es una interrupción.",
        ],
      },
      de: {
        title: "Gute Fragen im Online-Unterricht stellen",
        excerpt: "Ein paar kleine Gewohnheiten erleichtern es, gezielt Hilfe zu bekommen.",
        body: [
          "Benenne möglichst genau, wo du unsicher geworden bist. „Warum dieser Laut hier?“ hilft mehr als „Ich verstehe gar nichts“.",
          "Wenn du einen Moment brauchst, sag es. Eine Denkpause gehört zum Lernen, sie ist keine Störung.",
        ],
      },
      ar: {
        title: "طرح أسئلة جيدة في الحصة أونلاين",
        excerpt: "بعض العادات الصغيرة تجعل الحصول على المساعدة أسهل بكثير.",
        body: [
          "حاول أن تحدد اللحظة التي أصبح فيها الأمر غير واضح. سؤال مثل: «لماذا هذا الصوت هنا؟» أنفع من «لم أفهم شيئاً».",
          "إذا احتجت لحظة، قل ذلك. وقفة التفكير جزء من التعلّم لا مقاطعة له.",
        ],
      },
      pt: {
        title: "Fazer boas perguntas numa aula online",
        excerpt: "Alguns hábitos simples tornam muito mais fácil obter a ajuda de que precisa.",
        body: [
          "Tente indicar o momento exato em que deixou de estar claro. «Por que este som aqui?» é mais útil do que «não entendo nada».",
          "Se precisar de um momento, diga. Uma pausa para pensar faz parte da aprendizagem, não é uma interrupção.",
        ],
      },
    }),
  },
];
