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

- `robots.txt`: buscadores e buscas com IA entram; robôs de treino de IA ficam de fora. É um pedido, não uma trava: robô mal-intencionado ignora. A trava de verdade fica no sistema (repositório do app, `src/gestao/README.md` › Proteção contra robôs).

## Página para secretárias e calculadora

- `secretarias/`: página para a secretária apresentar o Docpede ao médico (ver `secretarias/README.md`).
- `componentes/`: calculadora de tempo (página inicial, secretárias e clínicas, em `#calculadora`), a folha "Mensagem para o médico" e o preço do Docpede Clínicas. Testes: `node --test componentes/*.test.js`.
- `3d/`: depois de mudar um `*.src.js`, montar de novo o `docpede3d.js` (esbuild com three@0.187.0, `--bundle --format=esm --minify`).
- **Reduzir movimento:** quem liga essa opção no aparelho vê os aparelhos 3D parados na pose final (sem entrada, sem seguir o mouse, sem giro na troca de tela), a cena "O problema" como página parada e nenhuma inclinação pelo mouse. Muda na hora se a pessoa trocar a opção com a página aberta (`calmo` em `index.html` e em `3d/aparelhos.src.js`).
- `docs/juridico/`: rascunhos para o advogado (não adotados). Atenção: com `.nojekyll`, tudo do repositório fica acessível por link; o `robots.txt` só pede para os buscadores não listarem.

## Docpede Clínicas (`para-clinicas/`)

- Página de vendas para clínicas com vários médicos, em `docpede.com.br/para-clinicas/`. Feita à mão (não vem mais do `blog-src`). Como funciona por dentro: `para-clinicas/README.md`.
- A página inicial tem o menu "Soluções", a linha "Tem uma clínica?", a seção `#docpede-clinicas` e a faixa abaixo dos planos; todos levam para lá.
- O preço (R$ 247 até 5 médicos, R$ 39 por médico a mais, anual = 10 mensalidades) mora em `componentes/precoClinica.js`, com teste. A mesma regra está no sistema, em `supabase/functions/_compartilhado/planos.ts`: mudou uma, muda a outra.
- Testes de tudo dos componentes: `node --test componentes/*.test.js`.
- O `3d/aparelhos.src.js` aceita `<canvas>` como tela e os atributos `data-ry`, `data-rx` (inclinação) e `data-girar` (o celular dá uma volta na troca). Mudou, monte de novo o `docpede3d.js`.

## O painel da administração (`painel/`)

`docpede.com.br/painel/`, gerado pelo repositório do sistema com `npm run montar-painel -- <esta-pasta>/painel`. Não mexa à mão.

## O sistema (`app/`)

A pasta `app/` é o sistema do Docpede já montado (painel da equipe e app do paciente), publicado em `docpede.com.br/app/`. Não mexa nela à mão: ela é gerada pelo repositório do sistema com `npm run montar-para-pages -- <esta-pasta>/app`.

O `404.html` leva os endereços das telas do sistema (ex.: `/app/painel/quadro`, `/app/<link-do-medico>/`) para dentro dele. Endereço que não é do sistema mostra "Página não encontrada".

## Pixel da Meta (`analytics.js`)

- Usa a mesma faixa de aceite do Google Analytics: só liga depois do "Aceitar", e só com o número em `META` (vazio = desligado).
- Quem aceitou antes, quando a faixa não citava a Meta, vê a faixa de novo (o aceite antigo vale só para o Google).
- Conta a visita (PageView), chegar na seção de planos (ViewContent, uma vez por visita), o clique em "Criar conta" (evento próprio `CriarContaClique`) e, no chat, abrir (Contact); o Lead sai só do servidor, com o CRM confirmado. Nunca dado digitado, nunca no `/app`, `/c` ou `/painel`. A Meta só carrega na home e em `/secretarias/`; no blog e em `/para-*` só roda o Google Analytics (o endereço e o título dessas páginas têm assunto clínico e não devem ir para a Meta). Página de venda nova que deva ter o pixel entra na lista `paginaDeVenda` do `analytics.js`.
- Conta criada (CompleteRegistration), teste de 14 dias (StartTrial) e assinatura (Subscribe) saem pelo servidor, pela função `meta-capi` do repositório do sistema.
- Ao pôr o número, atualizar a política (`privacidade/`, `#cookies`) na mesma mudança.
