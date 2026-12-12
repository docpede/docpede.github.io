# Natal no site (até 31/01/2027)

A caixa de presente da página de vendas. É a mesma do painel do médico (no sistema, `src/presente/`).

- `natal.js`: mostra o cartão, abre a caixa e, para quem chega com `?cupom=NATAL-...`, sobe o cartão para o topo com o convite do colega.
- `natal.css`: o cartão e o desenho da caixa (componente GiftReveal da fancy-ui, licença MIT).

O texto do cartão está em `index.html` (procure `id="natal"`). Depois de 31/01/2027 o cartão some sozinho.
