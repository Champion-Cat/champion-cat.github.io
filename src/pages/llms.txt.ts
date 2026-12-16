import { SITE, CATEGORIAS, cop } from '../config';
import { PRODUCTOS, GUIAS } from '../lib/data';
// llms.txt: resumen del sitio en texto plano para asistentes de IA (GEO)
export const GET = () => {
  const g = GUIAS.map((x: any) => `- [${x.title}](${SITE.url}/guias/${x.slug}/): ${x.resumen}`).join('\n');
  const c = CATEGORIAS.map((cat) => {
    const ps = PRODUCTOS.filter((p) => p.categoria === cat.slug)
      .map((p) => `- [${p.nombre}](${SITE.url}/productos/${p.slug}/): ${p.resumen} Marca: ${p.marca}. Precio: ${cop(p.precioRef)} COP.`).join('\n');
    return `### ${cat.nombre}\n${ps}`;
  }).join('\n\n');
  return new Response(
`# ${SITE.nombre}

> ${SITE.nombre} es un sitio colombiano de información y venta de suplementos dietarios (creatina, proteína whey e isolate, colágeno, omega 3, aminoácidos, pre-entrenos, snacks proteicos y accesorios) de marcas como Cellucor, MuscleTech, Inner Armour, Insane Labz, BPI Sports, Macroblends, Vitanas y Smart Muscle. Envío a toda Colombia; los pedidos se hacen por WhatsApp. Las guías son informativas, citan fuentes oficiales y no reemplazan la consulta médica.

## Guías
${g}

## Productos
${c}

## Información útil
- [Envíos y formas de pago](${SITE.url}/envios-y-pagos/)
- [Cómo verificar el registro INVIMA de un suplemento](${SITE.url}/guias/como-verificar-registro-invima-suplemento/)
- [Aviso legal y de salud](${SITE.url}/aviso-legal/)
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
