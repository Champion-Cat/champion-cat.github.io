// ============================================================
//  CONFIGURACIÓN PRINCIPAL — cambia aquí y se actualiza todo el sitio
// ============================================================
export const SITE = {
  nombre: 'PulsoFit',
  eslogan: 'Suplementos y gimnasio en casa, explicados sin rodeos',
  // Dominio final (cámbialo cuando tengas uno propio o uses Cloudflare/GitHub Pages)
  url: 'https://champion-cat.github.io',
  pais: 'Colombia',
  moneda: 'COP',
  idioma: 'es-CO',
  // WhatsApp de ventas: código de país + número, sin "+", espacios ni guiones
  whatsapp: '573164223181',
  email: 'papayowork@gmail.com',
  // Publicidad: pega aquí tu ID de Google AdSense (ca-pub-XXXX) cuando te aprueben.
  // Mientras esté vacío, los espacios de anuncio no se muestran.
  adsenseClient: '',
  ciudadesEnvio: 'todo Colombia',
};

export const CATEGORIAS = [
  { slug: 'creatina', nombre: 'Creatina', icono: 'Zap', desc: 'Creatina monohidratada y Creapure de marcas reconocidas: el suplemento deportivo más estudiado.' },
  { slug: 'proteina', nombre: 'Proteína', icono: 'Milk', desc: 'Proteína whey, isolate y ganadores de peso para completar tu proteína diaria.' },
  { slug: 'colageno', nombre: 'Colágeno', icono: 'Sparkles', desc: 'Péptidos de colágeno sin sabor para mezclar con café, jugo o batidos.' },
  { slug: 'vitaminas-minerales', nombre: 'Vitaminas y bienestar', icono: 'Sun', desc: 'Omega 3, multivitamínicos, greens y probióticos para todos los días.' },
  { slug: 'aminoacidos', nombre: 'Aminoácidos', icono: 'Activity', desc: 'BCAA, EAA y glutamina para tomar durante o después de entrenar.' },
  { slug: 'pre-entreno', nombre: 'Pre-entreno', icono: 'Flame', desc: 'Pre-entrenos con cafeína para adultos que entrenan. Lee las advertencias de cada uno.' },
  { slug: 'snacks', nombre: 'Snacks proteicos', icono: 'Package', desc: 'Barras, bites y chocolate con proteína para llevar.' },
  { slug: 'accesorios', nombre: 'Accesorios', icono: 'CupSoda', desc: 'Shakers, botellas y embudos para tus suplementos.' },
] as const;

export const waLink = (texto: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;

export const cop = (n: number) =>
  '$' + Math.round(n).toLocaleString('es-CO').replace(/,/g, '.');
