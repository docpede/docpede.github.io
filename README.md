# Docpede · página de vendas

Página de pré-venda do Docpede: um arquivo só (`index.html`), sem build, publicada pelo GitHub Pages.

## Como mexer

- **Textos e preço:** estão direto no `index.html`.
- **Botão "Quero ser fundador":** no fim do `index.html`, troque `LINK_FUNDADOR = ""` pelo link (WhatsApp, pagamento ou formulário). Vazio, o botão leva ao preço e avisa que as vagas abrem em breve.
- **Cores:** no começo do `<style>`, em `:root` (`--marca`, `--destaque`...).

## Regras

- Nada de dado de paciente real: as telas de exemplo usam nomes inventados.
- A página não cita nenhuma clínica: o Docpede é marca independente.
- Ver a página no computador: abra o `index.html` no navegador.

## O sistema (`app/`)

A pasta `app/` é o sistema do Docpede já montado (painel da equipe e app do paciente), publicado em `docpede.github.io/app/`. Não mexa nela à mão: ela é gerada pelo repositório do sistema com `npm run montar-para-pages -- <esta-pasta>/app`.

O `404.html` leva os endereços das telas do sistema (ex.: `/app/painel/quadro`, `/app/<link-do-medico>/`) para dentro dele. Endereço que não é do sistema mostra "Página não encontrada".
