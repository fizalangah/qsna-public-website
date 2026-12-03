import { defineLocalized, type FaqItem } from "./types";

export const faqs: FaqItem[] = [
  {
    id: "trial",
    i18n: defineLocalized({
      en: { question: "What happens in the free trial?", answer: "It is a 30-minute online meeting where you discuss your level, goals and timetable with a teacher. There is no payment and no obligation." },
      fr: { question: "Que se passe-t-il pendant l'essai gratuit ?", answer: "C'est une rencontre en ligne de 30 minutes pour discuter de votre niveau, de vos objectifs et de votre emploi du temps avec un enseignant. Aucun paiement ni engagement." },
      es: { question: "¿Qué ocurre en la clase gratuita?", answer: "Es una reunión online de 30 minutos para hablar de tu nivel, objetivos y horario con un profesor. No hay pago ni compromiso." },
      de: { question: "Was passiert in der kostenlosen Probestunde?", answer: "Es ist ein 30-minütiges Online-Treffen, in dem du Niveau, Ziele und Zeitplan mit einer Lehrkraft besprichst. Ohne Zahlung und Verpflichtung." },
      ar: { question: "ماذا يحدث في التجربة المجانية؟", answer: "لقاء أونلاين لمدة 30 دقيقة تناقش فيها مستواك وأهدافك ووقتك مع معلٍّ. دون دفع أو التزام." },
      pt: { question: "O que acontece na aula gratuita?", answer: "É um encontro online de 30 minutos para falar do seu nível, objetivos e horário com um professor. Sem pagamento e sem compromisso." },
    }),
  },
  {
    id: "children",
    i18n: defineLocalized({
      en: { question: "Are children and adults both welcome?", answer: "Yes. The website is designed for children and adults, with different starting points and learning formats." },
      fr: { question: "Les enfants et les adultes sont-ils les bienvenus ?", answer: "Oui. Le site s'adresse aux enfants comme aux adultes, avec des points de départ et des formats variés." },
      es: { question: "¿Se aceptan niños y adultos?", answer: "Sí. El sitio está pensado para niños y adultos, con distintos puntos de partida y formatos de aprendizaje." },
      de: { question: "Sind Kinder und Erwachsene willkommen?", answer: "Ja. Die Website richtet sich an Kinder und Erwachsene, mit unterschiedlichen Einstiegen und Lernformaten." },
      ar: { question: "هل يُرحّب بالأطفال والبالغين؟", answer: "نعم. صُمّم الموقع للأطفال والبالغين، مع نقاط بداية وصيغ تعلّم مختلفة." },
      pt: { question: "Crianças e adultos são bem-vindos?", answer: "Sim. O site foi pensado para crianças e adultos, com diferentes pontos de partida e formatos de aprendizagem." },
    }),
  },
  {
    id: "format",
    i18n: defineLocalized({
      en: { question: "Are classes one-to-one or in groups?", answer: "Both formats are described on this website. Your preference can be discussed during the enquiry." },
      fr: { question: "Les cours sont-ils individuels ou en groupe ?", answer: "Les deux formats sont décrits sur ce site. Votre préférence peut être discutée lors de la demande." },
      es: { question: "¿Las clases son individuales o grupales?", answer: "En este sitio se describen ambos formatos. Puedes comentar tu preferencia al enviar la solicitud." },
      de: { question: "Sind die Stunden einzeln oder in Gruppen?", answer: "Beide Formate werden auf dieser Website beschrieben. Deine Präferenz kann bei der Anfrage besprochen werden." },
      ar: { question: "هل الحصص فردية أم جماعية؟", answer: "يُذكر النموذجان على هذا الموقع. يمكن مناقشة تفضيلك عند تقديم الطلب." },
      pt: { question: "As aulas são individuais ou em grupo?", answer: "Ambos os formatos são descritos neste site. A sua preferência pode ser discutida no pedido." },
    }),
  },
  {
    id: "languages",
    i18n: defineLocalized({
      en: { question: "Which study languages are available?", answer: "English, Arabic and Urdu are confirmed as study-language options. The website interface also offers six languages." },
      fr: { question: "Quelles langues d'étude sont disponibles ?", answer: "L'anglais, l'arabe et l'ourdou sont confirmés comme options d'étude. L'interface du site propose également six langues." },
      es: { question: "¿Qué idiomas de estudio hay disponibles?", answer: "El inglés, el árabe y el urdu están confirmados como opciones de estudio. La interfaz del sitio ofrece también seis idiomas." },
      de: { question: "Welche Studiensprachen sind möglich?", answer: "Englisch, Arabisch und Urdu sind als Studiensprachen bestätigt. Die Website-Oberfläche bietet ebenfalls sechs Sprachen." },
      ar: { question: "ما لغات الدراسة المتاحة؟", answer: "الإنجليزية والعربية والأردية مؤكدة كلغات دراسة. واجهة الموقع تقدّم أيضاً ست لغات." },
      pt: { question: "Quais idiomas de estudo estão disponíveis?", answer: "Inglês, árabe e urdu estão confirmados como opções de estudo. A interface do site também oferece seis idiomas." },
    }),
  },
  {
    id: "schedule",
    i18n: defineLocalized({
      en: { question: "Can I choose a time in my own timezone?", answer: "Yes. The trial form asks for your preferred days, time window and time zone so scheduling can be discussed clearly." },
      fr: { question: "Puis-je choisir une heure dans mon fuseau horaire ?", answer: "Oui. Le formulaire demande vos jours, plages horaires et fuseau préférés pour clarifier la planification." },
      es: { question: "¿Puedo elegir una hora en mi zona horaria?", answer: "Sí. El formulario pide tus días, franjas horarias y zona horaria preferidos para organizar la agenda con claridad." },
      de: { question: "Kann ich eine Zeit in meiner Zeitzone wählen?", answer: "Ja. Das Formular fragt bevorzugte Tage, Zeitfenster und Zeitzone, damit Termine klar besprochen werden können." },
      ar: { question: "هل يمكنني اختيار وقت في منطقتي الزمنية؟", answer: "نعم. يطلب النموذج أيامك ووقتك المفضل ومنطقتك الزمنية لتوضيح جدولة الموعد." },
      pt: { question: "Posso escolher uma hora no meu fuso horário?", answer: "Sim. O formulário pede os seus dias, períodos e fuso horário preferidos para organizar os horários com clareza." },
    }),
  },
  {
    id: "beginner",
    i18n: defineLocalized({
      en: { question: "I am a complete beginner. Where do I start?", answer: "The learning paths section suggests a gradual route. You can also ask for a recommendation in the trial form." },
      fr: { question: "Je suis débutant complet. Par où commencer ?", answer: "Les parcours proposent une route progressive. Vous pouvez aussi demander une recommandation dans le formulaire." },
      es: { question: "Soy principiante total. ¿Por dónde empiezo?", answer: "La sección de rutas sugiere un camino gradual. También puedes pedir una recomendación en el formulario." },
      de: { question: "Ich bin ganz am Anfang. Wo beginne ich?", answer: "Der Bereich Lernwege schlägt einen allmählichen Weg vor. Du kannst auch im Formular um eine Empfehlung bitten." },
      ar: { question: "أنا مبتدئ تماماً. من أين أبدأ؟", answer: "يقترح قسم المسارات طريقاً تدريجياً. يمكنك أيضاً طلب توصية في نموذج التجربة." },
      pt: { question: "Sou completamente iniciante. Por onde começo?", answer: "A secção de percursos sugere um caminho gradual. Também pode pedir uma recomendação no formulário." },
    }),
  },
  {
    id: "pricing",
    i18n: defineLocalized({
      en: { question: "How much do classes cost?", answer: "No prices are published on this preview. Please enquire for current pricing; no payment is requested for the trial." },
      fr: { question: "Combien coûtent les cours ?", answer: "Aucun prix n'est publié dans cette prévisualisation. Veuillez vous renseigner ; aucun paiement n'est demandé pour l'essai." },
      es: { question: "¿Cuánto cuestan las clases?", answer: "No se publican precios en esta vista previa. Consulte los precios actuales; no se solicita pago por la clase gratuita." },
      de: { question: "Was kosten die Stunden?", answer: "In dieser Vorschau werden keine Preise veröffentlicht. Bitte nach aktuellen Preisen fragen; für die Probestunde wird nichts verlangt." },
      ar: { question: "كم تكلف الحصص؟", answer: "لا تُنشر أسعار في هذه المعاينة. يرجى الاستفسار عن الأسعار الحالية؛ ولا يُطلب مبلغ مقابل التجربة." },
      pt: { question: "Quanto custam as aulas?", answer: "Não são publicados preços nesta pré-visualização. Informe-se sobre os preços atuais; não é pedido pagamento pela aula de teste." },
    }),
  },
  {
    id: "platform",
    i18n: defineLocalized({
      en: { question: "Which platform is used for lessons?", answer: "Zoom and Google Meet are both possible options. The final choice and any recording policy are confirmed by the academy." },
      fr: { question: "Quelle plateforme est utilisée pour les cours ?", answer: "Zoom et Google Meet sont deux options possibles. Le choix final et la politique d'enregistrement sont confirmés par l'académie." },
      es: { question: "¿Qué plataforma se usa para las clases?", answer: "Zoom y Google Meet son opciones posibles. La elección final y la política de grabación las confirma la academia." },
      de: { question: "Welche Plattform wird für den Unterricht genutzt?", answer: "Zoom und Google Meet sind beide möglich. Endgültige Wahl und Aufzeichnungsregeln bestätigt die Akademie." },
      ar: { question: "أي منصة تُستخدم للحصص؟", answer: "كل من Zoom وGoogle Meet خياران محتملان. يؤكد الاختيار النهائي وسياسة التسجيل الأكاديمية." },
      pt: { question: "Que plataforma é usada nas aulas?", answer: "O Zoom e o Google Meet são opções possíveis. A escolha final e a política de gravação são confirmadas pela academia." },
    }),
  },
];
