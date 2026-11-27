import { defineLocalized, type Region } from "./types";

export const regions: Region[] = [
  {
    slug: "usa",
    i18n: defineLocalized({
      en: { name: "USA", headline: "Online Quran & Arabic classes for USA families", intro: "Learn from home with scheduling that respects school, work and family life across US time zones.", bullets: ["Evening and weekend options", "English, Arabic and Urdu study support"] },
      fr: { name: "États-Unis", headline: "Cours de Coran et d'arabe en ligne pour les familles américaines", intro: "Apprenez de chez vous avec un horaire adapté à l'école, au travail et à la vie familiale selon les fuseaux américains.", bullets: ["Options en soirée et le week-end", "Accompagnement en anglais, arabe et ourdou"] },
      es: { name: "Estados Unidos", headline: "Clases online de Corán y árabe para familias en EE. UU.", intro: "Aprende desde casa con horarios que respetan la escuela, el trabajo y la vida familiar en las zonas horarias de EE. UU.", bullets: ["Opciones por la tarde y fin de semana", "Apoyo en inglés, árabe y urdu"] },
      de: { name: "USA", headline: "Online-Kurse für Coran und Arabisch für Familien in den USA", intro: "Lerne von zu Hause mit Zeiten, die Schule, Arbeit und Familienleben in den US-Zeitzonen berücksichtigen.", bullets: ["Abend- und Wochenendoptionen", "Lernbegleitung in Englisch, Arabisch und Urdu"] },
      ar: { name: "الولايات المتحدة", headline: "حصص أونلاين في القرآن والعربية للأسر في أمريكا", intro: "تعلّم من المنزل بجدول يراعي المدرسة والعمل والحياة الأسرية عبر المناطق الزمنية الأمريكية.", bullets: ["خيارات مسائية ونهاية الأسبوع", "دعم دراسي بالإنجليزية والعربية والأردية"] },
      pt: { name: "EUA", headline: "Aulas online de Corão e árabe para famílias nos EUA", intro: "Aprenda em casa com horários que respeitam a escola, o trabalho e a vida familiar nos fusos americanos.", bullets: ["Opções à tarde e ao fim de semana", "Apoio em inglês, árabe e urdu"] },
    }),
  },
  {
    slug: "uk",
    i18n: defineLocalized({
      en: { name: "UK", headline: "Structured Islamic study for learners in the UK", intro: "A calm online route for children and adults balancing lessons with school, university or work.", bullets: ["After-school and evening preferences", "Beginner-friendly starting points"] },
      fr: { name: "Royaume-Uni", headline: "Études islamiques structurées pour les apprenants au Royaume-Uni", intro: "Un parcours en ligne serein pour enfants et adultes conciliant cours, université ou travail.", bullets: ["Préférences après l'école et en soirée", "Points de départ adaptés aux débutants"] },
      es: { name: "Reino Unido", headline: "Estudio islámico estructurado para alumnos del Reino Unido", intro: "Una ruta online serena para niños y adultos que compaginan clases con escuela, universidad o trabajo.", bullets: ["Preferencias después de clase y por la tarde", "Puntos de partida para principiantes"] },
      de: { name: "Vereinigtes Königreich", headline: "Strukturiertes islamisches Studium für Lernende im UK", intro: "Ein ruhiger Online-Weg für Kinder und Erwachsene zwischen Schule, Studium oder Arbeit.", bullets: ["Wünsche nach der Schule und abends", "Anfängerfreundliche Einstiege"] },
      ar: { name: "المملكة المتحدة", headline: "دراسة إسلامية منظّمة للمتعلمين في بريطانيا", intro: "مسار أونلاين هادئ للأطفال والبالغين الذين يوازنون الدروس مع المدرسة أو الجامعة أو العمل.", bullets: ["تفضيلات بعد المدرسة والمساء", "نقاط بداية تناسب المبتدئين"] },
      pt: { name: "Reino Unido", headline: "Estudo islâmico estruturado para alunos no Reino Unido", intro: "Um percurso online sereno para crianças e adultos que equilibram aulas com a escola, a universidade ou o trabalho.", bullets: ["Preferências depois da escola e à noite", "Pontos de partida para iniciantes"] },
    }),
  },
  {
    slug: "canada",
    i18n: defineLocalized({
      en: { name: "Canada", headline: "Online Islamic classes across Canadian provinces", intro: "Family-friendly lessons arranged around local time, from early morning to evening study slots.", bullets: ["Multiple time-zone aware options", "One-to-one and small-group formats"] },
      fr: { name: "Canada", headline: "Cours islamiques en ligne dans les provinces canadiennes", intro: "Des leçons adaptées aux familles selon l'heure locale, du matin au soir.", bullets: ["Options tenant compte des fuseaux horaires", "Formats individuels et en petits groupes"] },
      es: { name: "Canadá", headline: "Clases islámicas online en las provincias canadienses", intro: "Lecciones aptas para familias, organizadas según la hora local, desde la mañana hasta la tarde.", bullets: ["Opciones adaptadas a varias zonas horarias", "Formatos individuales y de grupo pequeño"] },
      de: { name: "Kanada", headline: "Online-Islamunterricht in den kanadischen Provinzen", intro: "Familienfreundliche Stunden nach lokaler Zeit, vom Morgen bis zum Abend.", bullets: ["Optionen für mehrere Zeitzonen", "Einzel- und Kleingruppenformate"] },
      ar: { name: "كندا", headline: "حصص إسلامية أونلاين في المقاطعات الكندية", intro: "دروس مناسبة للأسر ومنظّمة حسب الوقت المحلي، من الصباح إلى المساء.", bullets: ["خيارات تراعي المناطق الزمنية", "صيغ فردية ومجموعات صغيرة"] },
      pt: { name: "Canadá", headline: "Aulas islâmicas online nas províncias canadianas", intro: "Aulas para famílias organizadas de acordo com a hora local, da manhã à noite.", bullets: ["Opções atentas a vários fusos horários", "Formatos individual e em pequeno grupo"] },
    }),
  },
  {
    slug: "australia",
    i18n: defineLocalized({
      en: { name: "Australia", headline: "Quran and Arabic learning for Australian families", intro: "Live online lessons that work around school and community schedules across Australian states.", bullets: ["Morning, afternoon and evening windows", "Support for siblings learning together"] },
      fr: { name: "Australie", headline: "Apprendre le Coran et l'arabe pour les familles australiennes", intro: "Des cours en ligne directs adaptés à l'école et aux activités communautaires dans les États australiens.", bullets: ["Plages matin, après-midi et soir", "Accompagnement pour frères et sœurs"] },
      es: { name: "Australia", headline: "Aprendizaje de Corán y árabe para familias australianas", intro: "Clases en vivo adaptadas a la escuela y a la vida comunitaria en los estados australianos.", bullets: ["Franjas de mañana, tarde y noche", "Apoyo para hermanos que aprenden juntos"] },
      de: { name: "Australien", headline: "Koran- und Arabischlernen für australische Familien", intro: "Live-Online-Stunden, die zu Schule und Gemeindeleben in den australischen Bundesstaaten passen.", bullets: ["Morgen-, Nachmittags- und Abendfenster", "Begleitung für Geschwister"] },
      ar: { name: "أستراليا", headline: "تعلّم القرآن والعربية للأسر الأسترالية", intro: "حصص أونلاين مباشرة تناسب المدرسة والحياة المجتمعية في الولايات الأسترالية.", bullets: ["فترات صباحية وظهرية ومسائية", "دعم للأشقاء يتعلمون معاً"] },
      pt: { name: "Austrália", headline: "Aprendizagem do Corão e do árabe para famílias australianas", intro: "Aulas online ao vivo que se adaptam à escola e à vida comunitária nos estados australianos.", bullets: ["Períodos da manhã, tarde e noite", "Apoio para irmãos a aprender juntos"] },
    }),
  },
  {
    slug: "europe",
    i18n: defineLocalized({
      en: { name: "Europe", headline: "Islamic learning across European cities", intro: "One online classroom for learners in many European time zones and languages.", bullets: ["English, French, Spanish, German and Portuguese interface", "Flexible session windows"] },
      fr: { name: "Europe", headline: "Apprendre l'islam dans les villes européennes", intro: "Une classe en ligne pour apprenants répartis dans plusieurs fuseaux et langues européens.", bullets: ["Interface en anglais, français, espagnol, allemand et portugais", "Plages horaires flexibles"] },
      es: { name: "Europa", headline: "Aprendizaje islámico en ciudades europeas", intro: "Un aula online para alumnos en varias zonas horarias e idiomas europeos.", bullets: ["Interfaz en inglés, francés, español, alemán y portugués", "Franjas flexibles"] },
      de: { name: "Europa", headline: "Islamisches Lernen in europäischen Städten", intro: "Ein Online-Klassenraum für Lernende in vielen europäischen Zeitzonen und Sprachen.", bullets: ["Oberfläche in Englisch, Französisch, Spanisch, Deutsch und Portugiesisch", "Flexible Zeitfenster"] },
      ar: { name: "أوروبا", headline: "تعلّم الإسلام في المدن الأوروبية", intro: "فصل أونلاين واحد للمتعلمين في مناطق زمنية ولغات أوروبية متعددة.", bullets: ["واجهة بالإنجليزية والفرنسية والإسبانية والألمانية والبرتغالية", "فترات مرنة"] },
      pt: { name: "Europa", headline: "Aprendizagem islâmica em cidades europeias", intro: "Uma sala online para alunos em vários fusos horários e idiomas europeus.", bullets: ["Interface em inglês, francês, espanhol, alemão e português", "Períodos flexíveis"] },
    }),
  },
  {
    slug: "gulf",
    i18n: defineLocalized({
      en: { name: "Gulf", headline: "Quran and Islamic studies for Gulf families", intro: "Online learning that fits school days, family commitments and regional time zones.", bullets: ["Arabic and English study options", "Evening availability to enquire about"] },
      fr: { name: "Golfe", headline: "Coran et études islamiques pour les familles du Golfe", intro: "Un apprentissage en ligne adapté à l'école, à la famille et aux fuseaux régionaux.", bullets: ["Options d'étude en arabe et en anglais", "Disponibilités du soir à confirmer"] },
      es: { name: "Golfo", headline: "Corán y estudios islámicos para familias del Golfo", intro: "Aprendizaje online adaptado a la escuela, la familia y las zonas horarias regionales.", bullets: ["Opciones de estudio en árabe e inglés", "Disponibilidad por la tarde a consultar"] },
      de: { name: "Golf", headline: "Koran- und Islamstudien für Familien im Golfraum", intro: "Online-Lernen, das zu Schulalltag, Familie und regionalen Zeitzonen passt.", bullets: ["Studienoptionen auf Arabisch und Englisch", "Abendverfügbarkeit auf Anfrage"] },
      ar: { name: "الخليج", headline: "القرآن والدراسات الإسلامية لأسر الخليج", intro: "تعلّم أونلاين يناسب أيام المدرسة والالتزامات الأسرية والمناطق الزمنية الإقليمية.", bullets: ["خيارات دراسة بالعربية والإنجليزية", "تواجد مسائي للاستفسار"] },
      pt: { name: "Golfo", headline: "Corão e estudos islámicos para famílias do Golfo", intro: "Aprendizagem online que se adapta à escola, à família e aos fusos regionais.", bullets: ["Opções de estudo em árabe e inglês", "Disponibilidade à noite a confirmar"] },
    }),
  },
  {
    slug: "ireland",
    i18n: defineLocalized({
      en: { name: "Ireland", headline: "Online Quran classes for Irish learners", intro: "A focused place to begin reading, Tajweed or foundational Islamic studies from home.", bullets: ["Beginner and intermediate routes", "Local-time scheduling preferences"] },
      fr: { name: "Irlande", headline: "Cours de Coran en ligne pour les apprenants irlandais", intro: "Un point de départ clair pour la lecture, le Tajweed ou les bases des études islamiques à domicile.", bullets: ["Parcours débutant et intermédiaire", "Préférences horaires locales"] },
      es: { name: "Irlanda", headline: "Clases de Corán online para alumnos irlandeses", intro: "Un punto de partida claro para la lectura, el Tajweed o los fundamentos islámicos desde casa.", bullets: ["Rutas para principiantes e intermedios", "Preferencias de hora local"] },
      de: { name: "Irland", headline: "Online-Korankurse für Lernende in Irland", intro: "Ein klarer Einstieg in Lesung, Tajweed oder grundlegende Islamstudien von zu Hause.", bullets: ["Anfänger- und Mittelstufenwege", "Wünsche zur lokalen Uhrzeit"] },
      ar: { name: "أيرلندا", headline: "حصص قرآن أونلاين للمتعلمين في أيرلندا", intro: "نقطة بداية واضحة للقراءة والتجويد وأساسيات الدراسات الإسلامية من المنزل.", bullets: ["مسارات مبتدئة ومتوسطة", "تفضيلات وقت محلية"] },
      pt: { name: "Irlanda", headline: "Aulas de Corão online para alunos irlandeses", intro: "Um ponto de partida claro para a leitura, o Tajweed e os fundamentos dos estudos islámicos em casa.", bullets: ["Percursos para iniciantes e intermédios", "Preferências de hora local"] },
    }),
  },
  {
    slug: "new-zealand",
    i18n: defineLocalized({
      en: { name: "New Zealand", headline: "Islamic education online in New Zealand", intro: "Learn with a teacher online while keeping routines at home steady and familiar.", bullets: ["Family-friendly lesson windows", "Clear beginner entry points"] },
      fr: { name: "Nouvelle-Zélande", headline: "Éducation islamique en ligne en Nouvelle-Zélande", intro: "Apprenez avec un enseignant en ligne tout en gardant des repères stables à la maison.", bullets: ["Créneaux adaptés aux familles", "Entrées claires pour débutants"] },
      es: { name: "Nueva Zelanda", headline: "Educación islámica online en Nueva Zelanda", intro: "Aprende con un profesor online manteniendo rutinas familiares y conocidas.", bullets: ["Franjas aptas para familias", "Entradas claras para principiantes"] },
      de: { name: "Neuseeland", headline: "Islamische Bildung online in Neuseeland", intro: "Lerne online mit einer Lehrkraft und behalte zugleich vertraute Abläufe zu Hause bei.", bullets: ["Familienfreundliche Zeitfenster", "Klare Einstiege für Anfänger"] },
      ar: { name: "نيوزيلندا", headline: "تعليم إسلامي أونلاين في نيوزيلندا", intro: "تعلّم مع معلٍّ أونلاين مع الحفاظ على روتين منزلي مألوف وثابت.", bullets: ["فترات تناسب الأسر", "مداخل واضحة للمبتدئين"] },
      pt: { name: "Nova Zelândia", headline: "Educação islâmica online na Nova Zelândia", intro: "Aprenda com um professor online mantendo as rotinas em casa estáveis e familiares.", bullets: ["Períodos adequados às famílias", "Entradas claras para iniciantes"] },
    }),
  },
  {
    slug: "singapore",
    i18n: defineLocalized({
      en: { name: "Singapore", headline: "Focused online Quran and Arabic study", intro: "Short, purposeful lessons that fit busy weekdays and smaller living spaces.", bullets: ["Evening and weekend preferences", "Quiet, one-to-one learning from home"] },
      fr: { name: "Singapour", headline: "Étude ciblée du Coran et de l'arabe en ligne", intro: "Des leçons courtes et utiles adaptées aux journées chargées et aux espaces réduits.", bullets: ["Préférences en soirée et le week-end", "Apprentissage individuel calme à domicile"] },
      es: { name: "Singapur", headline: "Estudio concentrado de Corán y árabe online", intro: "Clases breves y útiles que encajan en días ocupados y espacios pequeños.", bullets: ["Preferencias por la tarde y fin de semana", "Aprendizaje individual tranquilo en casa"] },
      de: { name: "Singapur", headline: "Gezieltes Online-Studium von Koran und Arabisch", intro: "Kurze, zielgerichtete Stunden für volle Wochentage und kleine Wohnräume.", bullets: ["Abend- und Wochenendwünsche", "Ruhiger Einzelunterricht von zu Hause"] },
      ar: { name: "سنغافورة", headline: "دراسة مركّزة للقرآن والعربية أونلاين", intro: "حصص قصيرة وذات غاية تناسب الأيام المزدحمة والمساحات الصغيرة.", bullets: ["تفضيلات مسائية ونهاية الأسبوع", "تعلّم فردي هادئ من المنزل"] },
      pt: { name: "Singapura", headline: "Estudo focado do Corão e do árabe online", intro: "Aulas curtas e proveitosas que se encaixam em dias ocupados e espaços pequenos.", bullets: ["Preferências à noite e ao fim de semana", "Aprendizagem individual calma em casa"] },
    }),
  },
  {
    slug: "south-africa",
    i18n: defineLocalized({
      en: { name: "South Africa", headline: "Online Islamic learning for South African families", intro: "Study from home with live lessons arranged around local school and family time.", bullets: ["Afternoon and evening options", "Support for multiple learners in one family"] },
      fr: { name: "Afrique du Sud", headline: "Apprentissage islamique en ligne pour les familles sud-africaines", intro: "Étudiez de chez vous avec des cours en direct organisés autour de l'école et de la famille.", bullets: ["Options l'après-midi et le soir", "Accompagnement de plusieurs élèves dans une famille"] },
      es: { name: "Sudáfrica", headline: "Aprendizaje islámico online para familias sudafricanas", intro: "Estudia desde casa con clases en vivo organizadas según la escuela y el tiempo familiar.", bullets: ["Opciones por la tarde y la noche", "Apoyo para varios alumnos de una familia"] },
      de: { name: "Südafrika", headline: "Online-Islamlernen für südafrikanische Familien", intro: "Lerne von zu Hause mit Live-Stunden, die auf Schul- und Familienzeit abgestimmt sind.", bullets: ["Nachmittags- und Abendoptionen", "Begleitung für mehrere Lernende einer Familie"] },
      ar: { name: "جنوب أفريقيا", headline: "تعلّم إسلامي أونلاين للأسر في جنوب أفريقيا", intro: "ادرس من المنزل بحصص مباشرة تُرتّب حول وقت المدرسة والأسرة.", bullets: ["خيارات بعد الظهر والمساء", "دعم أكثر من متعلّم في الأسرة الواحدة"] },
      pt: { name: "África do Sul", headline: "Aprendizagem islâmica online para famílias sul-africanas", intro: "Estude em casa com aulas ao vivo organizadas em torno da escola e do tempo familiar.", bullets: ["Opções à tarde e à noite", "Apoio a vários alunos da mesma família"] },
    }),
  },
];
