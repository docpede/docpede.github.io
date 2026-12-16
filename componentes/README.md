# Componentes do site

Peças usadas em mais de uma página. Cada página baixa o código só quando a seção chega perto da tela.

- `calculo.js`: as contas da calculadora de tempo e os textos (plural, "quase 3 dias", "5h30", a mensagem para o médico). Sem tela, só funções.
- `calculadora.js`: monta a calculadora dentro de `<div data-calculadora="geral">` (página inicial), `data-calculadora="secretaria"` (página das secretárias) ou `data-calculadora="clinica"` (página das clínicas: perguntas sobre a recepção e todos os médicos, botões "Testar 14 dias grátis" e "Agendar demonstração"). O texto que já está dentro da div é o exemplo para quem está sem JavaScript e para o Google.
- `compartilhar.js`: a folha "Mensagem para o médico" (WhatsApp, WhatsApp Web, compartilhar do celular, copiar). Nunca envia nada sozinho, não pede contatos e não guarda telefone.
- `precoClinica.js`: o preço do Docpede Clínicas (R$ 247 por mês até 5 médicos, R$ 39 por médico a mais, de 1 a 200 médicos; anual = 10 mensalidades) e os links de teste e de demonstração com o número de médicos. A mesma regra está no sistema, em `supabase/functions/_compartilhado/planos.ts`: mudou uma, muda a outra.
- `componentes.css`: o visual das duas peças. Usa as cores e os botões (`.btn`) da própria página.

## Contas

minutos por mês = pedidos por dia × minutos por pedido × dias no mês; horas = minutos ÷ 60; ano = mês × 12; jornadas = horas ÷ 8; economia = horas × porcentagem. Só a apresentação arredonda.

Exemplo que precisa sempre dar certo: 20 pedidos, 3 minutos, 22 dias = 22 horas por mês, quase 3 dias de trabalho, 264 horas por ano, 33 jornadas.

Mudou uma conta ou um texto? Rode os testes:

```
node --test componentes/*.test.js
```

## Eventos (dataLayer)

Só nomes e faixas, nunca o que a pessoa digitou nem a mensagem: `calculadora_view`, `calculadora_started`, `calculadora_result_view` (com a faixa de horas), `calculadora_scenario_selected`, `calculadora_share_click`, `calculadora_trial_click`. A folha manda `*_share_open`, `*_whatsapp_click`, `*_copy_message`, `*_share_native` e `*_share_complete` (este só quando o celular confirma o compartilhamento). Ninguém confirma o envio pelo WhatsApp: o clique é o máximo que dá para saber.

O link que vai na mensagem leva `utm_source=secretaria` (ou `calculadora`) e o `utm_medium` de por onde saiu (`whatsapp`, `copia`, `compartilhar`). A página inicial guarda essa origem em `docpede:origem` e o cadastro do médico leva junto.

## Efeito de pixels dos cartões de plano (`pixelCard.js`)

Gerado do sistema (`src/visual/efeitoDePixels.ts`), não edite aqui: rode o comando escrito no topo daquele arquivo. Liga sozinho todo elemento com `data-pixel-card="escuro"` ou `data-pixel-card="verde"` (`data-pixel-atraso` em ms escalona a entrada). A base do estilo (tela dos pixels atrás, borda fina) está em cada página, junto do cartão, para não piscar enquanto o `componentes.css` carrega. Usado nos planos da página inicial e no preço de `/para-clinicas/`.
