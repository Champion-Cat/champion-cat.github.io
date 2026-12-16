# PulsoFit — suplementos y gimnasio en casa (Colombia)

Sitio estático hecho con **Astro** (~50k ⭐) + **Tailwind CSS** (~85k ⭐) + **Lucide** (íconos).
Costo de hosting: **$0** (Cloudflare Pages o GitHub Pages).

## Qué cambiar primero
Todo está en `src/config.ts`:
- `whatsapp`: tu número (ej. `573101234567`)
- `url`: tu dominio final
- `adsenseClient`: tu ID de Google AdSense cuando te aprueben
- `nombre`: el nombre de la marca

Productos: `src/data/products.json` (precio de venta en `precioRef`, foto oficial en `imagen`). Proveedor: catálogo Team Ferro Supps.
Guías: archivos `.md` en `src/content/guias/`.

## Cómo se publica
- Sitio en vivo: https://champion-cat.github.io
- El código vive en la rama `fuente`. Cada vez que se sube un cambio a `fuente`, GitHub Actions compila el sitio y lo publica en la rama `main`, que es la que muestra GitHub Pages.
- No hay que hacer nada a mano: editar un producto en `src/data/products.json` y subirlo a `fuente` basta.

## SEO y GEO incluidos
- Títulos, descripciones, canonical y Open Graph por página
- Datos estructurados schema.org: Organization, WebSite, Product, BreadcrumbList, ItemList, Article, FAQPage
- `sitemap-index.xml` automático
- `robots.txt` que permite a Google, Bing y rastreadores de IA (GPTBot, PerplexityBot, ClaudeBot, Google-Extended…)
- `llms.txt`: resumen del sitio para asistentes de IA
- Guías con "Respuesta rápida" arriba, fecha de actualización, preguntas frecuentes y fuentes (lo que más citan las IA)

## Cómo se vende
El cliente arma su pedido → toca "Enviar pedido por WhatsApp" → te llega el mensaje con productos, nombre, ciudad y dirección → tú le haces el pedido al proveedor (Team Ferro Supps) → se despacha a la dirección del cliente.

## Reglas para no meterse en problemas (INVIMA)
- Solo publicar suplementos con registro sanitario INVIMA vigente (pídeselo al proveedor).
- Nunca publicar SARMs, péptidos, hormonas, quemadores ni "precursores de testosterona" aunque estén en el catálogo del proveedor.
- Nada de "cura", "trata", "previene", "baja X kilos", "quema grasa" ni testimonios inventados.
- Usar los textos/piezas que el titular del registro tenga aprobados cuando los haya.

## Comandos
```
npm install
npm run dev      # vista local
npm run build    # genera /dist
```
