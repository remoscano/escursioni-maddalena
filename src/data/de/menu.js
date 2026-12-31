import { percorsiPrenota } from '../percorsi.js';
// Tedesco: menu e indirizzi delle pagine tradotte (pagina italiana → pagina tedesca).
export const menu = [
  { href: '/de/bootsausfluege/', testo: 'Ausflüge' },
  { href: '/de/bootsausfluege/bootstour-la-maddalena-archipel/', testo: '7-Inseln-Tour' },
  { href: '/de/unsere-boote/', testo: 'Unsere Boote' },
  { href: '/de/praktische-infos/', testo: 'Praktische Infos' },
  { href: '/de/faq/', testo: 'Fragen' },
  { href: '/de/blog/', testo: 'Blog' },
  { href: '/de/kontakt/', testo: 'Kontakt' },
];

export const pagine = {
  '/': '/de/',
  '/blog/': '/de/blog/',
  '/escursioni/': '/de/bootsausfluege/',
  '/gommone/': '/de/unsere-boote/',
  '/info-utili/': '/de/praktische-infos/',
  '/domande-frequenti/': '/de/faq/',
  '/contatti/': '/de/kontakt/',
  '/richiesta/': '/de/anfrage/',
  '/privacy/': '/de/datenschutz/',
  '/cookie/': '/de/cookies/',
  '/prenota/': percorsiPrenota.de.prenota,
  '/condizioni/': percorsiPrenota.de.condizioni,
  '/buono-regalo/': percorsiPrenota.de.buono,
  '/recesso/': percorsiPrenota.de.recesso,
};
