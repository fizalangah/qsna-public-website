import { defineLocalized, type Teacher } from "./types";

export const teachers: Teacher[] = [
  {
    slug: "sample-teacher-one",
    i18n: defineLocalized({
      en: {
        name: "Sample Teacher 01",
        role: "Quran reading & Tajweed",
        bio: "This card demonstrates how a teacher profile will appear. Name, credentials and availability are intentionally left unconfirmed.",
        subjects: ["Quran Reading", "Tajweed", "Beginner Support"],
      },
      fr: {
        name: "Enseignant exemple 01",
        role: "Lecture du Coran et Tajweed",
        bio: "Cette carte montre l'apparence d'un profil d'enseignant. Nom, qualifications et disponibilités sont volontairement non confirmés.",
        subjects: ["Lecture du Coran", "Tajweed", "Accompagnement débutant"],
      },
      es: {
        name: "Profesor de ejemplo 01",
        role: "Lectura del Corán y Tajweed",
        bio: "Esta tarjeta muestra cómo se verá un perfil de profesor. Nombre, credenciales y disponibilidad se dejan sin confirmar a propósito.",
        subjects: ["Lectura del Corán", "Tajweed", "Apoyo a principiantes"],
      },
      de: {
        name: "Beispiellehrkraft 01",
        role: "Koranlesung & Tajweed",
        bio: "Diese Karte zeigt, wie ein Lehrerprofil aussehen wird. Name, Qualifikationen und Verfügbarkeit sind bewusst unbestätigt.",
        subjects: ["Koranlesung", "Tajweed", "Anfängerbegleitung"],
      },
      ar: {
        name: "معلّم تجريبي 01",
        role: "قراءة القرآن والتجويد",
        bio: "تُظهر هذه البطاقة شكل ملف المعلّم. أُبقي الاسم والمؤهلات والتواجد غير مؤكدة عن قصد.",
        subjects: ["قراءة القرآن", "التجويد", "دعم المبتدئين"],
      },
      pt: {
        name: "Professor de exemplo 01",
        role: "Leitura do Corão e Tajweed",
        bio: "Este cartão mostra como será um perfil de professor. Nome, credenciais e disponibilidade ficam deliberadamente por confirmar.",
        subjects: ["Leitura do Corão", "Tajweed", "Apoio a iniciantes"],
      },
    }),
  },
  {
    slug: "sample-teacher-two",
    i18n: defineLocalized({
      en: {
        name: "Sample Teacher 02",
        role: "Arabic language",
        bio: "A layout placeholder for a female teacher profile. No personal identity, institution or experience is claimed here.",
        subjects: ["Conversational Arabic", "Reading & Writing", "Vocabulary"],
      },
      fr: {
        name: "Enseignante exemple 02",
        role: "Langue arabe",
        bio: "Un emplacement de mise en page pour un profil d'enseignante. Aucune identité, institution ou expérience n'est affirmée ici.",
        subjects: ["Arabe conversationnel", "Lecture et écriture", "Vocabulaire"],
      },
      es: {
        name: "Profesora de ejemplo 02",
        role: "Lengua árabe",
        bio: "Un marcador de diseño para un perfil de profesora. No se afirma ninguna identidad, institución ni experiencia.",
        subjects: ["Árabe conversacional", "Lectura y escritura", "Vocabulario"],
      },
      de: {
        name: "Beispiellehrkraft 02",
        role: "Arabische Sprache",
        bio: "Ein Layout-Platzhalter für ein Lehrerinnenprofil. Hier werden keine Identität, Institution oder Erfahrung behauptet.",
        subjects: ["Arabisch im Gespräch", "Lesen & Schreiben", "Wortschatz"],
      },
      ar: {
        name: "معلّمة تجريبية 02",
        role: "اللغة العربية",
        bio: "نموذج تخطيط لملف معلّمة. لا يُدعى هنا أي اسم أو جهة أو خبرة محددة.",
        subjects: ["العربية المحادثة", "القراءة والكتابة", "المفردات"],
      },
      pt: {
        name: "Professora de exemplo 02",
        role: "Língua árabe",
        bio: "Um marcador de layout para um perfil de professora. Nenhuma identidade, instituição ou experiência é afirmada aqui.",
        subjects: ["Árabe conversacional", "Leitura e escrita", "Vocabulário"],
      },
    }),
  },
  {
    slug: "sample-teacher-three",
    i18n: defineLocalized({
      en: {
        name: "Sample Teacher 03",
        role: "Islamic studies",
        bio: "A second placeholder showing the faculty card layout. Details will be replaced with client-approved profiles.",
        subjects: ["Foundations of Islam", "Seerah", "Ethics"],
      },
      fr: {
        name: "Enseignant exemple 03",
        role: "Études islamiques",
        bio: "Un second emplacement montrant la mise en page des cartes. Les détails seront remplacés par des profils validés.",
        subjects: ["Fondements de l'islam", "Sirah", "Éthique"],
      },
      es: {
        name: "Profesor de ejemplo 03",
        role: "Estudios islámicos",
        bio: "Un segundo marcador que muestra el diseño de las tarjetas. Los datos se sustituirán por perfiles aprobados por el cliente.",
        subjects: ["Fundamentos del islam", "Sirah", "Ética"],
      },
      de: {
        name: "Beispiellehrkraft 03",
        role: "Islamstudien",
        bio: "Ein zweiter Platzhalter für das Kartenlayout. Die Angaben werden durch freigegebene Profile ersetzt.",
        subjects: ["Grundlagen des Islams", "Sirah", "Ethik"],
      },
      ar: {
        name: "معلّم تجريبي 03",
        role: "الدراسات الإسلامية",
        bio: "نموذج ثانٍ لعرض بطاقات الهيئة التدريسية. ستُستبدل البيانات بملفات معتمدة من العميل.",
        subjects: ["أساسيات الإسلام", "السيرة", "الأخلاق"],
      },
      pt: {
        name: "Professor de exemplo 03",
        role: "Estudos islámicos",
        bio: "Um segundo marcador a mostrar o layout dos cartões. Os dados serão substituídos por perfis aprovados pelo cliente.",
        subjects: ["Fundamentos do Islão", "Sirah", "Ética"],
      },
    }),
  },
];
