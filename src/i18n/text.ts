// Screen text for French, Spanish and German (English is the source). Suggested wording: B3x approves every line before it ships.
// Anatomy lessons and module content stay in English for now.
export const DICTS: Record<'fr' | 'es' | 'de', Record<string, string>> = {
  fr: {
    'Home': 'Accueil', 'Lessons': 'Leçons', 'Practise': 'S’entraîner', 'Settings': 'Réglages', 'Account': 'Compte',
    'Feedback': 'Commentaires', 'Install app': 'Installer l’application', 'Privacy': 'Confidentialité',
    'Menu': 'Menu', 'Close': 'Fermer', 'Main': 'Principal', 'Main menu': 'Menu principal', 'More': 'Plus',
    'All lessons': 'Toutes les leçons', 'Language': 'Langue', 'Skip to main content': 'Aller au contenu principal',
    'Your account': 'Votre compte',
  },
  es: {
    'Home': 'Inicio', 'Lessons': 'Lecciones', 'Practise': 'Practicar', 'Settings': 'Ajustes', 'Account': 'Cuenta',
    'Feedback': 'Comentarios', 'Install app': 'Instalar la aplicación', 'Privacy': 'Privacidad',
    'Menu': 'Menú', 'Close': 'Cerrar', 'Main': 'Principal', 'Main menu': 'Menú principal', 'More': 'Más',
    'All lessons': 'Todas las lecciones', 'Language': 'Idioma', 'Skip to main content': 'Ir al contenido principal',
    'Your account': 'Tu cuenta',
  },
  de: {
    'Home': 'Start', 'Lessons': 'Lektionen', 'Practise': 'Üben', 'Settings': 'Einstellungen', 'Account': 'Konto',
    'Feedback': 'Feedback', 'Install app': 'App installieren', 'Privacy': 'Datenschutz',
    'Menu': 'Menü', 'Close': 'Schließen', 'Main': 'Hauptnavigation', 'Main menu': 'Hauptmenü', 'More': 'Mehr',
    'All lessons': 'Alle Lektionen', 'Language': 'Sprache', 'Skip to main content': 'Zum Hauptinhalt springen',
    'Your account': 'Dein Konto',
  },
};
// Suggested wording for the first-visit question, in each language (B3x approves).
export const ASK_HEADINGS = {
  en: 'Which language do you want?',
  fr: 'Quelle langue voulez-vous ?',
  es: '¿Qué idioma quieres?',
  de: 'Welche Sprache möchtest du?',
};
