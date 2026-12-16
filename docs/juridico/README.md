# Jurídico · rascunhos para revisão

> **Rascunho para revisão jurídica — não adotado.**

Esta pasta guarda propostas de texto para o advogado ler. Nada aqui vale para o cliente: os textos que valem são as páginas publicadas `termos/index.html` e `privacidade/index.html`, que **não** foram mudadas.

- `termos-proposta.md`: o que mudar nos Termos de Uso (Plano Clínicas, licenças de médicos, marca da clínica, permissões, pagamentos, cancelamento, teste grátis, acesso limitado, exportação e saída de médicos), com o motivo e o texto proposto.
- `privacidade-conferencia.md`: a Política de Privacidade de hoje comparada com o que o sistema faz de verdade, com cada diferença e o texto sugerido.

## Cuidado: esta pasta vai para a internet

O site é publicado pelo GitHub Pages com o arquivo `.nojekyll`, então **todo arquivo do repositório fica acessível pelo endereço** (ex.: `docpede.com.br/docs/juridico/termos-proposta.md`) depois que o ramo é juntado ao principal. Não dá para esconder uma pasta só por configuração.

O que foi feito:

- `robots.txt` pede aos buscadores para não listar `/docs/` (não impede quem tem o link de abrir).
- Os arquivos são Markdown (`.md`), não páginas HTML: não aparecem no menu nem no `sitemap.xml`.

Se o texto não puder ficar acessível nem por link direto, antes de juntar ao ramo principal mova esta pasta para o repositório do sistema (privado) ou mande os arquivos ao advogado por fora.

## Como usar

1. O advogado lê e anota.
2. O Felipe decide o que entra.
3. Só então alguém muda `termos/index.html` e `privacidade/index.html`, com a data nova no topo e o aviso aos médicos (seção 15 dos Termos e 10 da Política).
