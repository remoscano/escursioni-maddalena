import { percorsiPrenota } from '../percorsi.js';
// Spagnolo: menu e indirizzi delle pagine tradotte (pagina italiana → pagina spagnola).
export const menu = [
  { href: '/es/excursiones-en-barco/', testo: 'Excursiones' },
  { href: '/es/excursiones-en-barco/excursion-archipielago-la-maddalena/', testo: 'Tour de las 7 islas' },
  { href: '/es/barcos/', testo: 'Barcos' },
  { href: '/es/informacion-util/', testo: 'Info útil' },
  { href: '/es/preguntas-frecuentes/', testo: 'Preguntas' },
  { href: '/es/blog/', testo: 'Blog' },
  { href: '/es/contacto/', testo: 'Contacto' },
];

export const pagine = {
  '/': '/es/',
  '/blog/': '/es/blog/',
  '/escursioni/': '/es/excursiones-en-barco/',
  '/gommone/': '/es/barcos/',
  '/info-utili/': '/es/informacion-util/',
  '/domande-frequenti/': '/es/preguntas-frecuentes/',
  '/contatti/': '/es/contacto/',
  '/richiesta/': '/es/solicitud/',
  '/privacy/': '/es/privacidad/',
  '/cookie/': '/es/cookies/',
  '/prenota/': percorsiPrenota.es.prenota,
  '/condizioni/': percorsiPrenota.es.condizioni,
  '/buono-regalo/': percorsiPrenota.es.buono,
  '/recesso/': percorsiPrenota.es.recesso,
};
