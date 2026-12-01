import type { APIRoute } from 'astro';
import { categoriasBlog, type CategoriaBlog } from '../../../config';
import { postsDaCategoria } from '../../../lib/blog';
import { markdownCategoria } from '../../../conteudo/blog';
import { respostaMarkdown } from '../../../lib/markdown';

// As mesmas categorias da página HTML (só as que têm artigos)
export async function getStaticPaths() {
  const ids = Object.keys(categoriasBlog) as CategoriaBlog[];
  const lista = await Promise.all(ids.map(async (categoria) => ({ categoria, n: (await postsDaCategoria(categoria)).length })));
  return lista.filter((c) => c.n > 0).map(({ categoria }) => ({ params: { categoria } }));
}

// Versão Markdown da categoria, para agentes de IA (também servida com Accept: text/markdown)
export const GET: APIRoute = async ({ params, site }) => respostaMarkdown(await markdownCategoria(params.categoria as CategoriaBlog, site));
