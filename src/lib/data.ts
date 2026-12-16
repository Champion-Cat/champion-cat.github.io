import productos from '../data/products.json';
import { CATEGORIAS } from '../config';

export type Producto = (typeof productos)[number];
export const PRODUCTOS = [...productos].sort((a, b) => b.tendencia - a.tendencia);
export const porSlug = (s: string) => PRODUCTOS.find((p) => p.slug === s);
export const porCategoria = (c: string) => PRODUCTOS.filter((p) => p.categoria === c);
export const categoria = (c: string) => CATEGORIAS.find((x) => x.slug === c);

const mods = import.meta.glob('../content/guias/*.md', { eager: true }) as Record<string, any>;
export const GUIAS = Object.entries(mods)
  .map(([path, m]) => ({ slug: path.split('/').pop()!.replace('.md', ''), ...m.frontmatter, Content: m.Content }))
  .sort((a: any, b: any) => (a.fecha < b.fecha ? 1 : -1));
export const guiasDeProducto = (slug: string) => GUIAS.filter((g: any) => (g.productos || []).includes(slug));
