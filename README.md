# Docpede · página de vendas

Página de vendas do Docpede, em https://docpede.com.br: um arquivo só (`index.html`), sem build, publicada pelo GitHub Pages.

## Como mexer

- **Textos e planos:** direto no `index.html` (seção `id="planos"`: Essencial R$ 97 e Personalizado R$ 147).
- **Botões:** "Entrar" leva a `/app/entrar` e "Criar conta" a `/app/criar-conta`, as telas do próprio sistema.
- **Cores:** no começo do `<style>`, em `:root`. Fundo off-white (`#F8F7F4`), texto quase preto, botões pretos em pílula; o verde Docpede só no logo e em detalhes. Sem degradê nem brilho.
- **O iPhone da abertura** é desenhado só com HTML e CSS (aro, ilha, botões), sem imagem: pesa quase nada e fica nítido em qualquer tela. A tela de dentro mostra o app do paciente com a cor de uma médica de exemplo.
- **Celular primeiro:** conferir em 360, 390 e 430px, sem rolagem para o lado. No celular, "Entrar" e "Criar conta" ficam fixos no rodapé depois que a pessoa rola a página.

## Regras

- Nada de dado de paciente real: as telas de exemplo usam nomes inventados.
- A página não cita nenhuma clínica: o Docpede é marca independente.
- Ver a página no computador: abra o `index.html` no navegador.
- O script no fim da página anota de onde a pessoa veio (marcas `utm_`, anúncio, site anterior) em `docpede:origem`, a mesma regra de `src/conta/origem.ts` do sistema. Mudou uma, muda a outra. O mesmo script guarda o cupom do link (`?cupom=MAIS30`) em `docpede:cupom`, como `src/plano/cupom.ts`. Não manda nada a lugar nenhum: o sistema envia no primeiro acesso.

## Página para secretárias e calculadora

- `secretarias/`: página para a secretária apresentar o Docpede ao médico (ver `secretarias/README.md`).
- `componentes/`: calculadora de tempo (página inicial em `#calculadora` e na página das secretárias) e a folha "Mensagem para o médico". Testes: `node --test componentes/calculo.test.js`.
- `3d/`: depois de mudar um `*.src.js`, montar de novo o `docpede3d.js` (esbuild com three@0.187.0, `--bundle --format=esm --minify`).

## O painel da administração (`painel/`)

`docpede.com.br/painel/`, gerado pelo repositório do sistema com `npm run montar-painel -- <esta-pasta>/painel`. Não mexa à mão.

## O sistema (`app/`)

A pasta `app/` é o sistema do Docpede já montado (painel da equipe e app do paciente), publicado em `docpede.com.br/app/`. Não mexa nela à mão: ela é gerada pelo repositório do sistema com `npm run montar-para-pages -- <esta-pasta>/app`.

O `404.html` leva os endereços das telas do sistema (ex.: `/app/painel/quadro`, `/app/<link-do-medico>/`) para dentro dele. Endereço que não é do sistema mostra "Página não encontrada".
