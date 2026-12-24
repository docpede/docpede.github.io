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

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonld = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");
const dataLonga = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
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

// ---------- ler as páginas por especialidade e as páginas do produto (planos, como funciona) ----------
const lerPaginas = (pastaEsp) => fs.existsSync(pastaEsp) ? fs.readdirSync(pastaEsp).filter((f) => f.endsWith(".md")).map((f) => {
  const { data, content } = matter(fs.readFileSync(path.join(pastaEsp, f), "utf8"));
  for (const campo of ["titulo", "descricao", "slug", "data", "resumo", "rotulo"]) {
    if (!data[campo]) throw new Error(`${f}: falta "${campo}" no cabeçalho`);
  }
  if (data.data instanceof Date) data.data = data.data.toISOString().slice(0, 10);
  if (data.atualizado instanceof Date) data.atualizado = data.atualizado.toISOString().slice(0, 10);
  data.atualizado = data.atualizado || data.data;
  return { ...data, html: marked.parse(content) };
}).sort((a, b) => (a.rotulo > b.rotulo ? 1 : -1)) : [];
const especialidades = lerPaginas(path.join(AQUI, "especialidades"));
const paginas = lerPaginas(path.join(AQUI, "paginas"));

// ---------- peças comuns ----------
const cabecalho = (atual) => `<header class="topo">
  <div class="envoltorio">
    <a class="logo" href="/" aria-label="Docpede, início">
      ${logoSvg}
      docpede
    </a>
    <nav class="links" aria-label="Seções">
      <a href="/como-funciona/">Como funciona</a>
      <a href="/planos/">Planos e preços</a>
      <a href="/#perguntas">Perguntas</a>
      <a href="/blog/"${atual === "blog" ? ' aria-current="page"' : ""}>Blog</a>
    </nav>
    <div class="topo-acoes">
      <a class="botao texto pequeno" href="/app/entrar">Entrar</a>
      <a class="botao pequeno so-computador" href="/app/criar-conta">Quero meu tempo de volta</a>
    </div>
  </div>
</header>`;

const rodape = `<footer>
  <div class="envoltorio rodape-grade">
    <div class="rodape-marca">
      <strong>Docpede</strong>
      <p>Pedidos de receita, atestado e laudo, organizados para o médico.</p>
      <p><a href="https://www.instagram.com/doc.pede/" rel="noopener">Instagram @doc.pede</a></p>
    </div>
    <nav aria-label="Produto">
      <p class="rodape-titulo">Produto</p>
      <ul>
        <li><a href="/como-funciona/">Como funciona</a></li>
        <li><a href="/#acompanhamento">Calendário de acompanhamento</a></li>
        <li><a href="/#tudo">Evolução da consulta</a></li>
        <li><a href="/#seguranca">Segurança</a></li>
        <li><a href="/#calculadora">Calculadora de tempo</a></li>
        <li><a href="/planos/">Planos e preços</a></li>
        <li><a href="/#perguntas">Perguntas</a></li>
      </ul>
    </nav>
    <nav aria-label="Para quem">
      <p class="rodape-titulo">Para quem</p>
      <ul>
        <li><a href="/para-clinicas/">Docpede Clínicas</a></li>
        <li><a href="/secretarias/">Para secretárias</a></li>
${especialidades.map((e) => `        <li><a href="/${e.slug}/">${esc(e.rotulo)}</a></li>`).join("\n")}
      </ul>
    </nav>
    <nav aria-label="Conteúdo e conta">
      <p class="rodape-titulo">Conteúdo e conta</p>
      <ul>
        <li><a href="/blog/">Blog</a></li>
        <li><a href="/privacidade/">Política de Privacidade</a></li>
        <li><a href="/termos/">Termos de Uso</a></li>
        <li><a href="/app/entrar">Entrar</a></li>
        <li><a href="/app/criar-conta">Criar conta</a></li>
      </ul>
    </nav>
  </div>
  <div class="envoltorio rodape-fim">© 2026 Docpede</div>
</footer>`;

const icones = `<link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/icone-192.png" type="image/png" sizes="192x192" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />`;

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
<script src="/analytics.js" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${cabecalho(atual)}
${corpo}
${rodape}
</body>
</html>
`;

// ---------- páginas dos artigos ----------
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
  if (faq.length) {
    grafo.push({
      "@type": "FAQPage",
      mainEntity: faq.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
    });
  }

  const corpo = `<main id="conteudo" tabindex="-1">
  <div class="envoltorio">
    <div class="estreito">
      <nav class="migalhas" aria-label="Você está em">
        <a href="/">Docpede</a><span aria-hidden="true">›</span><a href="/blog/">Blog</a>
      </nav>
      <article>
        <h1>${esc(p.titulo)}</h1>
        <p class="linha-fina">
          <span>Por <strong>equipe Docpede</strong></span>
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
          <p>Receita, atestado, laudo e exame chegam num quadro só seu. Só o CRM e o WhatsApp, pronto em 2 minutos. 14 dias sem custo.</p>
          <a class="botao" href="/app/criar-conta">Quero meu tempo de volta</a>
        </section>
${outros.length ? `        <section class="leia-tambem">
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

// ---------- páginas por especialidade e do produto ----------
for (const e of [...especialidades, ...paginas]) {
  const migalha = paginas.includes(e) ? e.rotulo : `Para ${e.rotulo.toLowerCase()}`;
  const url = `${SITE}/${e.slug}/`;
  const faq = e.faq || [];
  const outras = especialidades.filter((x) => x.slug !== e.slug);
  const grafo = [
    { "@type": "Organization", "@id": `${SITE}/#organizacao`, name: "Docpede", url: `${SITE}/` },
    {
      "@type": "WebPage",
      "@id": `${url}#pagina`,
      name: e.titulo,
      description: e.descricao,
      url,
      inLanguage: "pt-BR",
      datePublished: e.data,
      dateModified: e.atualizado,
      isPartOf: { "@id": `${SITE}/#site` },
      publisher: { "@id": `${SITE}/#organizacao` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docpede", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: migalha, item: url },
      ],
    },
  ];
  if (faq.length) {
    grafo.push({
      "@type": "FAQPage",
      mainEntity: faq.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
    });
  }
  const corpo = `<main id="conteudo" tabindex="-1">
  <div class="envoltorio">
    <div class="estreito">
      <nav class="migalhas" aria-label="Você está em">
        <a href="/">Docpede</a><span aria-hidden="true">›</span><span aria-current="page">${esc(migalha)}</span>
      </nav>
      <article>
        <h1>${esc(e.titulo)}</h1>
        <p class="linha-fina">
          <span>Atualizado em <time datetime="${e.atualizado}">${dataLonga(e.atualizado)}</time></span>
        </p>
        <div class="resposta"><span class="rotulo">Em resumo</span><p>${esc(e.resumo)}</p></div>
        <div class="texto">
${e.html}
        </div>
${faq.length ? `        <section class="perguntas" aria-labelledby="perguntas-titulo">
          <h2 id="perguntas-titulo">Perguntas frequentes</h2>
${faq.map((q) => `          <details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join("\n")}
        </section>
` : ""}        <section class="convite">
          <h2>Teste o Docpede no seu consultório</h2>
          <p>Receita, atestado, laudo e exame chegam num quadro só seu. Só o CRM e o WhatsApp, pronto em 2 minutos. 14 dias sem custo. Depois, a partir de R$ 97 por mês, sem fidelidade.</p>
          <a class="botao" href="/app/criar-conta">Quero meu tempo de volta</a>
        </section>
        <section class="leia-tambem">
          <h2>${paginas.includes(e) ? "Para cada especialidade" : "Para outras especialidades"}</h2>
          <ul>
${outras.map((o) => `            <li><a href="/${o.slug}/">Sistema para ${esc(o.rotulo.toLowerCase())}</a></li>`).join("\n")}
            <li><a href="/para-clinicas/">Docpede Clínicas, para clínicas com vários médicos</a></li>
          </ul>
        </section>
      </article>
    </div>
  </div>
</main>`;
  const dir = path.join(RAIZ, e.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pagina({
    titulo: e.titulo_seo || `${e.titulo} · Docpede`,
    descricao: e.descricao,
    url,
    og: "website",
    atual: "",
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
  corpo: `<main id="conteudo" tabindex="-1">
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
const ultimoPost = posts.reduce((m, p) => (p.atualizado > m ? p.atualizado : m), "2000-01-01");
const ultimo = [...especialidades, ...paginas].reduce((m, e) => (e.atualizado > m ? e.atualizado : m), ultimoPost);
const fixas = [
  { loc: `${SITE}/`, lastmod: ultimo > "2026-12-15" ? ultimo : "2026-12-15" },
  { loc: `${SITE}/privacidade/`, lastmod: "2026-12-07" },
  { loc: `${SITE}/termos/`, lastmod: "2026-12-12" },
  { loc: `${SITE}/secretarias/`, lastmod: "2026-12-15" },
  { loc: `${SITE}/para-clinicas/`, lastmod: "2026-12-15" },
  ...[...paginas, ...especialidades].map((e) => ({ loc: `${SITE}/${e.slug}/`, lastmod: e.atualizado })),
  { loc: urlBlog, lastmod: ultimoPost },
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

> Sistema para médicos e secretárias: o paciente pede renovação de receita, atestado, laudo e exame pelo celular, e o consultório organiza tudo num quadro, com a sua marca e um calendário de acompanhamento terapêutico (controle de quem precisa voltar depois de receita, laudo ou atestado, que não é uma agenda de horários). Site em português do Brasil. Não confundir com o DocPad (editor de texto e gerador de sites).

## Páginas principais
${paginas.map((e) => `- [${e.titulo}](${SITE}/${e.slug}/): ${e.descricao}`).join("\n")}
- [Página inicial](${SITE}/): o que o Docpede faz, recursos, segurança, planos e perguntas frequentes
- [Política de Privacidade](${SITE}/privacidade/): como os dados são tratados
- [Termos de Uso](${SITE}/termos/): regras de uso, planos e responsabilidades
- [Docpede para secretárias](${SITE}/secretarias/): como a secretária organiza os pedidos dos pacientes num painel, ao lado do médico, e como apresentar o Docpede a ele
- [Docpede Clínicas](${SITE}/para-clinicas/): sistema para clínicas médicas com vários médicos: portal do paciente com a marca da clínica, painel único para a recepção, acompanhamento de retornos e preço pelo número de médicos (a partir de R$ 247 por mês com até 5 médicos, R$ 39 por médico a mais; secretárias não pagam)
- [Calculadora de tempo](${SITE}/#calculadora): simulação de quanto tempo o consultório dedica aos pedidos dos pacientes por mês e por ano

## Para cada especialidade
${especialidades.map((e) => `- [${e.titulo}](${SITE}/${e.slug}/): ${e.descricao}`).join("\n")}

## Blog
${posts.map((p) => `- [${p.titulo}](${SITE}/blog/${p.slug}/): ${p.descricao}`).join("\n")}
`);

console.log(`Montado: ${posts.length} artigos e ${especialidades.length} páginas por especialidade.`);
