# Docpede Clínicas (`/para-clinicas/`)

Página de vendas para clínicas com vários médicos. Sem build: abre direto no navegador.

## Arquivos

- `index.html`: o texto da página, as perguntas (também no JSON-LD `FAQPage`), o `Product` com o preço base e as migalhas. É o que o Google lê.
- `estilo.css`: o visual. Mesmas cores, botões, topo, perguntas e rodapé da página inicial.
- `telas.js`: as telas de exemplo (portal do paciente, quadro da recepção, indicadores, acompanhamento), desenhadas no próprio navegador num `<canvas>`, com a cor e o logotipo de cada clínica. Não há imagem de tela para manter.
- `pagina.js`: faz a página andar. A história do pedido conforme a rolagem, as quatro clínicas, "Experimente com a sua marca", as abas por pessoa, o filtro do acompanhamento e a conta do preço.
- `/componentes/precoClinica.js`: a conta do preço e os links (ver abaixo).
- `/img/clinicas/`: a imagem de compartilhamento (1200 × 630) e os dois portais que aparecem na página inicial. Foram tiradas das próprias telas de `telas.js`.

## Clínicas e pessoas de exemplo

Todas inventadas: Centro Médico Aravi (multidisciplinar), Valecor Cardiologia, Lirial Dermatologia e Calmaris (psiquiatria e psicologia), com médicos, pacientes e equipe também inventados. Perto de cada tela aparece "Clínicas e pessoas fictícias". Nunca use o nome de uma clínica ou de um médico de verdade. A tela de pedidos não mostra remédio.

## Aparelhos

Cada aparelho tem duas camadas (`<canvas>`). A página desenha a tela nova na camada escondida e troca `data-tela`: no 3D a tela esmaece de uma para a outra, e sem 3D a moldura de CSS mostra a mesma coisa. O 3D (`/3d/docpede3d.js`) só é baixado depois do primeiro gesto, com um aparelho perto da tela, e não vem com economia de dados ligada.

Atributos que a página usa (definidos em `/3d/aparelhos.src.js`):

- `data-entrada`: `tempo` (entra sozinho) ou um número de 0 a 1 (a tampa do MacBook abre conforme a rolagem).
- `data-ry`, `data-rx`: inclinação extra em graus.
- `data-girar`: mudou junto com `data-tela`, o celular dá uma volta e troca de tela de costas (troca de marca).

Com "reduzir movimento" ligado, a história não prende a rolagem: os botões 1 a 8 trocam as telas.

## "Experimente com a sua marca"

Nome, cor e logotipo ficam só na memória da aba. O logotipo vira uma imagem local (`blob:`), e o endereço é desfeito logo depois de carregar. Nada vai para servidor nenhum, nada fica no `localStorage`. Cor clara demais: o texto sobre ela fica preto (contraste 4,5 ou mais, conta em `telas.js`).

## Preço

`/componentes/precoClinica.js`: R$ 247 por mês com até 5 médicos, mais R$ 39 por médico, de 1 a 200 médicos; anual = 10 mensalidades. A mesma regra está no sistema, em `supabase/functions/_compartilhado/planos.ts`: **mudou uma, muda a outra**. Teste:

```
node --test componentes/*.test.js
```

Os botões de teste levam a `/app/criar-conta?modalidade=clinica&medicos=N&periodo=mensal|anual`. A demonstração abre o WhatsApp com a mensagem pronta e o número de médicos; nada é enviado sozinho.

## Eventos (dataLayer)

Sem dado pessoal: `clinicas_page_view`, `clinicas_historia_passo`, `clinicas_marca_exemplo`, `clinicas_marca_propria` (só qual campo mudou), `clinicas_papel`, `clinicas_filtro_acompanhamento`, `clinicas_preco_medicos`, `clinicas_preco_periodo`, `clinicas_cta_teste` e `clinicas_cta_conversa`.
