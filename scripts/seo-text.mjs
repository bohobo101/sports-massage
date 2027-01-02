// The words on the search pages, in each language (PLAYBOOK sections 4.9 and 7.8).
// Suggested wording: B3x approves every line before it ships. French, Spanish and German are not checked by a native speaker.
const app = 'Sports Massage Anatomy';

export const TAGS = { en: 'en-GB', fr: 'fr', es: 'es', de: 'de' };

export const TEXT = {
  en: {
    sources: 'Sources', allLessons: 'All lessons', lessons: 'Lessons', modules: 'Modules', tools: 'Study tools', memoryAids: 'Memory aids', muscleCards: 'Muscle cards',
    lessonsDescription: 'Every free anatomy and physiology lesson for sports massage students, by module.',
    moduleDescription: (title, list) => `Free lessons in ${title}: ${list}`,
    homeTitle: 'Sports Massage Anatomy: free course for massage students',
    homeDescription: 'Free anatomy and physiology course for sports massage students: 44 modules of short lessons, with quizzes and memory aids. No ads, no account needed.',
    homeLead: (n) => `Free anatomy and physiology course for sports massage students: ${n} short lessons with quizzes and memory aids. No ads and no account needed.`,
    faqHeading: 'Questions and answers',
    faq: (n, list) => [
      ['Is Sports Massage Anatomy free?', 'Yes. It is free and has no ads.'],
      ['Do I need an account?', 'No. Your progress is saved on your device. Sign in only if you want it on more than one device.'],
      ['What does the course cover?', `${n} modules: ${list}.`],
      ['Where does the information come from?', 'Each lesson lists its sources at the end.'],
      ['Who is it for?', 'Sports massage students, and anyone else who wants to learn anatomy and physiology for massage or yoga.'],
    ],
  },
  fr: {
    sources: 'Sources', allLessons: 'Toutes les leçons', lessons: 'Leçons', modules: 'Modules', tools: 'Outils de révision', memoryAids: 'Aide-mémoire', muscleCards: 'Cartes des muscles',
    lessonsDescription: 'Toutes les leçons gratuites d’anatomie et de physiologie pour le massage sportif, par module.',
    moduleDescription: (title, list) => `Leçons gratuites, ${title} : ${list}`,
    homeTitle: 'Anatomie du massage sportif : cours gratuit',
    homeDescription: 'Cours gratuit d’anatomie et de physiologie pour le massage sportif : leçons courtes, quiz et aide-mémoire. Sans publicité, sans compte.',
    homeLead: (n) => `Un cours gratuit d’anatomie et de physiologie pour le massage sportif : ${n} leçons courtes avec quiz et aide-mémoire. Sans publicité et sans compte.`,
    faqHeading: 'Questions et réponses',
    faq: (n, list) => [
      [`${app} est-il gratuit ?`, 'Oui. L’application est gratuite et sans publicité.'],
      ['Faut-il créer un compte ?', 'Non. Votre progression est enregistrée sur votre appareil. Connectez-vous seulement si vous la voulez sur plusieurs appareils.'],
      ['Que contient le cours ?', `${n} modules : ${list}.`],
      ['D’où viennent les informations ?', 'Chaque leçon indique ses sources à la fin.'],
      ['À qui s’adresse-t-il ?', 'Aux élèves en massage sportif, et à toute personne qui veut apprendre l’anatomie et la physiologie pour le massage ou le yoga.'],
    ],
  },
  es: {
    sources: 'Fuentes', allLessons: 'Todas las lecciones', lessons: 'Lecciones', modules: 'Módulos', tools: 'Herramientas de estudio', memoryAids: 'Trucos de memoria', muscleCards: 'Tarjetas de músculos',
    lessonsDescription: 'Todas las lecciones gratuitas de anatomía y fisiología para masaje deportivo, por módulo.',
    moduleDescription: (title, list) => `Lecciones gratuitas de ${title}: ${list}`,
    homeTitle: 'Anatomía para masaje deportivo: curso gratis',
    homeDescription: 'Curso gratuito de anatomía y fisiología para masaje deportivo: lecciones cortas, cuestionarios y trucos de memoria. Sin anuncios ni cuenta.',
    homeLead: (n) => `Curso gratuito de anatomía y fisiología para masaje deportivo: ${n} lecciones cortas con cuestionarios y trucos de memoria. Sin anuncios y sin cuenta.`,
    faqHeading: 'Preguntas y respuestas',
    faq: (n, list) => [
      [`¿${app} es gratis?`, 'Sí. Es gratis y no tiene anuncios.'],
      ['¿Necesito una cuenta?', 'No. Tu progreso se guarda en tu dispositivo. Inicia sesión solo si quieres tenerlo en varios dispositivos.'],
      ['¿Qué incluye el curso?', `${n} módulos: ${list}.`],
      ['¿De dónde viene la información?', 'Cada lección indica sus fuentes al final.'],
      ['¿Para quién es?', 'Para estudiantes de masaje deportivo y para cualquiera que quiera aprender anatomía y fisiología para el masaje o el yoga.'],
    ],
  },
  de: {
    sources: 'Quellen', allLessons: 'Alle Lektionen', lessons: 'Lektionen', modules: 'Module', tools: 'Lernhilfen', memoryAids: 'Merkhilfen', muscleCards: 'Muskelkarten',
    lessonsDescription: 'Kostenlose Lektionen zu Anatomie und Physiologie für die Sportmassage, nach Modulen.',
    moduleDescription: (title, list) => `Kostenlose Lektionen, ${title}: ${list}`,
    homeTitle: 'Anatomie für die Sportmassage: kostenloser Kurs',
    homeDescription: 'Kostenloser Kurs in Anatomie und Physiologie für die Sportmassage: kurze Lektionen, Quizfragen und Merkhilfen. Ohne Werbung, ohne Konto.',
    homeLead: (n) => `Ein kostenloser Kurs in Anatomie und Physiologie für die Sportmassage: ${n} kurze Lektionen mit Quizfragen und Merkhilfen. Ohne Werbung und ohne Konto.`,
    faqHeading: 'Fragen und Antworten',
    faq: (n, list) => [
      [`Ist ${app} kostenlos?`, 'Ja. Die App ist kostenlos und ohne Werbung.'],
      ['Brauche ich ein Konto?', 'Nein. Dein Fortschritt wird auf deinem Gerät gespeichert. Melde dich nur an, wenn du ihn auf mehreren Geräten haben möchtest.'],
      ['Was enthält der Kurs?', `${n} Module: ${list}.`],
      ['Woher stammen die Informationen?', 'Jede Lektion nennt am Ende ihre Quellen.'],
      ['Für wen ist er gedacht?', 'Für angehende Sportmasseure und alle, die Anatomie und Physiologie für Massage oder Yoga lernen möchten.'],
    ],
  },
};
