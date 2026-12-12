// Monta o blog do Docpede a partir de blog-src/posts/*.md.
// Uso (dentro de blog-src): npm install && npm run montar
// Escreve: ../blog/index.html, ../blog/<slug>/index.html, ../blog/feed.xml, ../sitemap.xml e ../llms.txt
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "..");
const SITE = "https://docpede.com.br";
const autor = JSON.parse(fs.readFileSync(path.join(AQUI, "autor", "fabricio.json"), "utf8"));

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonld = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");
const dataLonga = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
const iniciais = (n) => n.replace(/^Dr\.?a?\s+/i, "").split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const slugTitulo = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Logo igual ao da página de vendas
const landing = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
const logoSvg = (landing.match(/<svg viewBox="3\.6 4\.5 37 39"[\s\S]*?<\/svg>/) || [""])[0];

// Títulos de seção ganham âncora
marked.use({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const texto = this.parser.parseInline(tokens);
      const id = slugTitulo(texto.replace(/<[^>]+>/g, ""));
      return `<h${depth} id="${id}">${texto}</h${depth}>\n`;
    },
  },
});

// ---------- ler os posts ----------
const pastaPosts = path.join(AQUI, "posts");
const posts = fs.readdirSync(pastaPosts).filter((f) => f.endsWith(".md")).map((f) => {
  const { data, content } = matter(fs.readFileSync(path.join(pastaPosts, f), "utf8"));
  for (const campo of ["titulo", "descricao", "slug", "data", "resumo"]) {
    if (!data[campo]) throw new Error(`${f}: falta "${campo}" no cabeçalho`);
  }
  if (data.data instanceof Date) data.data = data.data.toISOString().slice(0, 10);
  if (data.atualizado instanceof Date) data.atualizado = data.atualizado.toISOString().slice(0, 10);
  data.atualizado = data.atualizado || data.data;
  return { ...data, corpo: content, html: marked.parse(content) };
}).sort((a, b) => (a.data < b.data ? 1 : -1));

// ---------- peças comuns ----------
const cabecalho = (atual) => `<header class="topo">
  <div class="envoltorio">
    <a class="logo" href="/" aria-label="Docpede, início">
      ${logoSvg}
      docpede
    </a>
    <nav class="links" aria-label="Seções">
      <a href="/#como-funciona">Como funciona</a>
      <a href="/#planos">Planos</a>
      <a href="/#perguntas">Perguntas</a>
      <a href="/blog/"${atual === "blog" ? ' aria-current="page"' : ""}>Blog</a>
    </nav>
    <div class="topo-acoes">
      <a class="botao texto pequeno" href="/app/entrar">Entrar</a>
      <a class="botao pequeno so-computador" href="/app/criar-conta">Testar 14 dias grátis</a>
    </div>
  </div>
</header>`;

const rodape = `<footer>
  <div class="envoltorio">
    <span>© 2026 Docpede · <a href="/privacidade/">Política de Privacidade</a> · <a href="/blog/">Blog</a></span>
    <span>Pedidos de receita, atestado e laudo, organizados para o médico.</span>
  </div>
</footer>`;

const icones = `<link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
  <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`;

const pessoa = {
  "@type": "Person",
  "@id": `${SITE}/blog/#fabricio-tambani`,
  name: autor.nome,
  jobTitle: autor.cargo,
  identifier: autor.registro,
  description: autor.bio,
};

const pagina = ({ titulo, descricao, url, og, atual, json, corpo }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descricao)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" type="application/rss+xml" title="Blog Docpede" href="${SITE}/blog/feed.xml" />
  <meta property="og:site_name" content="Docpede" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:type" content="${og}" />
  <meta property="og:title" content="${esc(titulo)}" />
  <meta property="og:description" content="${esc(descricao)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/img/compartilhar.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  ${icones}
  <link rel="stylesheet" href="/blog/estilo.css" />
  <script type="application/ld+json">
${jsonld(json)}
  </script>
</head>
<body>
${cabecalho(atual)}
${corpo}
${rodape}
</body>
</html>
`;

// ---------- páginas dos artigos ----------
const caixaRevisor = () => `<aside class="revisor" aria-label="Revisão médica">
      <div class="foto">${autor.foto ? `<img src="${esc(autor.foto)}" alt="${esc(autor.nome)}" width="64" height="64" loading="lazy" />` : iniciais(autor.nome)}</div>
      <div>
        <p class="quem">Revisão médica</p>
        <p class="nome">${esc(autor.nome)}</p>
        <p class="cargo">${esc(autor.cargo)} · ${esc(autor.registro)}</p>
        <p class="bio">${esc(autor.bio)}</p>
      </div>
    </aside>`;

for (const p of posts) {
  const url = `${SITE}/blog/${p.slug}/`;
  const outros = (p.leia_tambem && p.leia_tambem.length ? p.leia_tambem.map((s) => posts.find((x) => x.slug === s)).filter(Boolean) : posts.filter((x) => x.slug !== p.slug)).slice(0, 3);
  const faq = p.faq || [];

  const grafo = [
    { "@type": "Organization", "@id": `${SITE}/#organizacao`, name: "Docpede", url: `${SITE}/` },
    {
      "@type": "Article",
      "@id": `${url}#artigo`,
      headline: p.titulo,
      description: p.descricao,
      datePublished: p.data,
      dateModified: p.atualizado,
      inLanguage: "pt-BR",
      image: `${SITE}/img/compartilhar.jpg`,
      author: { "@id": `${SITE}/#organizacao` },
      publisher: { "@id": `${SITE}/#organizacao` },
      isPartOf: { "@id": `${SITE}/#site` },
      mainEntityOfPage: url,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docpede", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
        { "@type": "ListItem", position: 3, name: p.titulo, item: url },
      ],
    },
  ];
  if (p.revisado) {
    grafo.push({
      "@type": "WebPage",
      "@id": url,
      url,
      name: p.titulo,
      inLanguage: "pt-BR",
      reviewedBy: pessoa,
      lastReviewed: p.atualizado,
      mainEntity: { "@id": `${url}#artigo` },
    });
  }
  if (faq.length) {
    grafo.push({
      "@type": "FAQPage",
      mainEntity: faq.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
    });
  }

  const corpo = `<main>
  <div class="envoltorio">
    <div class="estreito">
      <nav class="migalhas" aria-label="Você está em">
        <a href="/">Docpede</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>
      </nav>
      <article>
        <h1>${esc(p.titulo)}</h1>
        <p class="linha-fina">
          <span>Por <strong>equipe Docpede</strong></span>
          ${p.revisado ? `<span>Revisão médica: <strong>${esc(autor.nome)}</strong> (${esc(autor.registro)})</span>` : ""}
          <span>Atualizado em <time datetime="${p.atualizado}">${dataLonga(p.atualizado)}</time></span>
        </p>
        <div class="resposta"><span class="rotulo">Resposta rápida</span><p>${esc(p.resumo)}</p></div>
        <div class="texto">
${p.html}
        </div>
${faq.length ? `        <section class="perguntas" aria-labelledby="perguntas-titulo">
          <h2 id="perguntas-titulo">Perguntas frequentes</h2>
${faq.map((q) => `          <details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join("\n")}
        </section>
` : ""}        <section class="convite">
          <h2>Tire os pedidos dos pacientes do seu WhatsApp</h2>
          <p>Receita, atestado, laudo e exame chegam num quadro só seu. 14 dias grátis, sem cartão.</p>
          <a class="botao" href="/app/criar-conta">Testar 14 dias grátis</a>
        </section>
${p.revisado ? "        " + caixaRevisor() + "\n" : ""}${outros.length ? `        <section class="leia-tambem">
          <h2>Leia também</h2>
          <ul>
${outros.map((o) => `            <li><a href="/blog/${o.slug}/">${esc(o.titulo)}</a></li>`).join("\n")}
          </ul>
        </section>
` : ""}      </article>
    </div>
  </div>
</main>`;

  const dir = path.join(RAIZ, "blog", p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pagina({
    titulo: p.titulo_seo || `${p.titulo} · Docpede`,
    descricao: p.descricao,
    url,
    og: "article",
    atual: "blog",
    json: { "@context": "https://schema.org", "@graph": grafo },
    corpo,
  }));
}

// ---------- índice do blog ----------
const urlBlog = `${SITE}/blog/`;
fs.writeFileSync(path.join(RAIZ, "blog", "index.html"), pagina({
  titulo: "Blog Docpede · Gestão de pedidos, receitas e rotina do consultório",
  descricao: "Guias práticos para médicos e secretárias: pedidos de receita, atestado e laudo, uso do WhatsApp e proteção dos dados de saúde dos pacientes.",
  url: urlBlog,
  og: "website",
  atual: "blog",
  json: {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Blog", "@id": `${urlBlog}#blog`, name: "Blog Docpede", url: urlBlog, inLanguage: "pt-BR", publisher: { "@id": `${SITE}/#organizacao` },
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.titulo, url: `${SITE}/blog/${p.slug}/`, datePublished: p.data })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docpede", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: urlBlog } ] },
    ],
  },
  corpo: `<main>
  <div class="envoltorio">
    <div class="titulo-lista">
      <h1>Blog do Docpede</h1>
      <p>Guias práticos para médicos e secretárias: pedidos, receitas, agenda e cuidado com os dados dos pacientes.</p>
    </div>
    <div class="cartoes">
${posts.map((p) => `      <a class="cartao" href="/blog/${p.slug}/">
        <h2>${esc(p.titulo)}</h2>
        <p>${esc(p.descricao)}</p>
        <time datetime="${p.atualizado}">${dataLonga(p.atualizado)}</time>
      </a>`).join("\n")}
    </div>
  </div>
</main>`,
}));

// ---------- feed ----------
const rfc = (iso) => new Date(iso + "T12:00:00Z").toUTCString();
fs.writeFileSync(path.join(RAIZ, "blog", "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog Docpede</title>
    <link>${urlBlog}</link>
    <atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Guias práticos para médicos e secretárias sobre pedidos de receita, atestado, laudo e dados de saúde.</description>
    <language>pt-BR</language>
${posts.map((p) => `    <item>
      <title>${esc(p.titulo)}</title>
      <link>${SITE}/blog/${p.slug}/</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}/</guid>
      <pubDate>${rfc(p.data)}</pubDate>
      <description>${esc(p.descricao)}</description>
    </item>`).join("\n")}
  </channel>
</rss>
`);

// ---------- sitemap ----------
const ultimo = posts.reduce((m, p) => (p.atualizado > m ? p.atualizado : m), "2000-01-01");
const fixas = [
  { loc: `${SITE}/`, lastmod: ultimo > "2026-12-11" ? ultimo : "2026-12-11" },
  { loc: `${SITE}/privacidade/`, lastmod: "2026-12-07" },
  { loc: urlBlog, lastmod: ultimo },
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}/`, lastmod: p.atualizado })),
];
fs.writeFileSync(path.join(RAIZ, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${fixas.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`).join("\n")}
</urlset>
`);

// ---------- llms.txt ----------
fs.writeFileSync(path.join(RAIZ, "llms.txt"), `# Docpede

> Sistema para médicos e secretárias: o paciente pede renovação de receita, atestado, laudo e exame pelo celular, e o consultório organiza tudo num quadro, com a sua marca. Site em português do Brasil. Não confundir com o DocPad (editor de texto e gerador de sites).

## Páginas principais
- [Página inicial](${SITE}/): o que o Docpede faz, recursos, segurança, planos e perguntas frequentes
- [Política de Privacidade](${SITE}/privacidade/): como os dados são tratados

## Blog
${posts.map((p) => `- [${p.titulo}](${SITE}/blog/${p.slug}/): ${p.descricao}`).join("\n")}
`);

console.log(`Blog montado: ${posts.length} artigos.`);
