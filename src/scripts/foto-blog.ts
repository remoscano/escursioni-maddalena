// Foto degli articoli del blog: la loro, se c'è, altrimenti quella del loro argomento (pilastri in src/data/blog.js).
import { pilastroDi } from '../data/blog.js';
const tutte = import.meta.glob<{ default: ImageMetadata }>('../assets/foto/**/*.jpg', { eager: true });
export const fotoSito = (percorso: string) => tutte[`../assets/foto/${percorso}.jpg`]?.default;
export const fotoArticolo = (a: any) => a.data.immagine ?? fotoSito(pilastroDi(a.data.pilastro)?.foto ?? '');
