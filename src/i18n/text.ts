// Screen text for French, Spanish and German (English is the source). Suggested wording: B3x approves every line before it ships.
// Anatomy lessons and module content stay in English for now.
export const DICTS: Record<'fr' | 'es' | 'de', Record<string, string>> = {
  fr: {
    'Watch out': 'Attention', 'Common mix-ups': 'Confusions fréquentes', 'All common mix-ups': 'Toutes les confusions fréquentes', 'Test yourself': 'Testez-vous', 'Show the answer': 'Voir la réponse', 'The things people muddle most often in anatomy and massage.': 'Ce que l’on confond le plus souvent en anatomie et en massage.',
    'Home': 'Accueil', 'Lessons': 'Leçons', 'Practise': 'S’entraîner', 'Settings': 'Réglages', 'Account': 'Compte',
    'Feedback': 'Commentaires', 'Install app': 'Installer l’application', 'Privacy': 'Confidentialité',
    'Menu': 'Menu', 'Close': 'Fermer', 'Main': 'Principal', 'Main menu': 'Menu principal', 'More': 'Plus',
    'All lessons': 'Toutes les leçons', 'Language': 'Langue', 'Skip to main content': 'Aller au contenu principal',
    'Your account': 'Votre compte',
  },
  es: {
    'Watch out': 'Cuidado', 'Common mix-ups': 'Errores frecuentes', 'All common mix-ups': 'Todos los errores frecuentes', 'Test yourself': 'Ponte a prueba', 'Show the answer': 'Ver la respuesta', 'The things people muddle most often in anatomy and massage.': 'Lo que más se suele confundir en anatomía y masaje.',
    'Home': 'Inicio', 'Lessons': 'Lecciones', 'Practise': 'Practicar', 'Settings': 'Ajustes', 'Account': 'Cuenta',
    'Feedback': 'Comentarios', 'Install app': 'Instalar la aplicación', 'Privacy': 'Privacidad',
    'Menu': 'Menú', 'Close': 'Cerrar', 'Main': 'Principal', 'Main menu': 'Menú principal', 'More': 'Más',
    'All lessons': 'Todas las lecciones', 'Language': 'Idioma', 'Skip to main content': 'Ir al contenido principal',
    'Your account': 'Tu cuenta',
  },
  de: {
    'Watch out': 'Aufgepasst', 'Common mix-ups': 'Häufige Verwechslungen', 'All common mix-ups': 'Alle häufigen Verwechslungen', 'Test yourself': 'Teste dich', 'Show the answer': 'Antwort zeigen', 'The things people muddle most often in anatomy and massage.': 'Was in Anatomie und Massage am häufigsten verwechselt wird.',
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
