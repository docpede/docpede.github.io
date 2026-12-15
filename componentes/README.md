# Componentes do site

Peças usadas em mais de uma página. Cada página baixa o código só quando a seção chega perto da tela.

- `calculo.js`: as contas da calculadora de tempo e os textos (plural, "quase 3 dias", "5h30", a mensagem para o médico). Sem tela, só funções.
- `calculadora.js`: monta a calculadora dentro de `<div data-calculadora="geral">` (página inicial) ou `data-calculadora="secretaria"` (página das secretárias). O texto que já está dentro da div é o exemplo para quem está sem JavaScript e para o Google.
- `compartilhar.js`: a folha "Mensagem para o médico" (WhatsApp, WhatsApp Web, compartilhar do celular, copiar). Nunca envia nada sozinho, não pede contatos e não guarda telefone.
- `componentes.css`: o visual das duas peças. Usa as cores e os botões (`.btn`) da própria página.

## Contas

minutos por mês = pedidos por dia × minutos por pedido × dias no mês; horas = minutos ÷ 60; ano = mês × 12; jornadas = horas ÷ 8; economia = horas × porcentagem. Só a apresentação arredonda.

Exemplo que precisa sempre dar certo: 20 pedidos, 3 minutos, 22 dias = 22 horas por mês, quase 3 dias de trabalho, 264 horas por ano, 33 jornadas.

Mudou uma conta ou um texto? Rode os testes:

```
node --test componentes/calculo.test.js
```

## Eventos (dataLayer)

Só nomes e faixas, nunca o que a pessoa digitou nem a mensagem: `calculadora_view`, `calculadora_started`, `calculadora_result_view` (com a faixa de horas), `calculadora_scenario_selected`, `calculadora_share_click`, `calculadora_trial_click`. A folha manda `*_share_open`, `*_whatsapp_click`, `*_copy_message`, `*_share_native` e `*_share_complete` (este só quando o celular confirma o compartilhamento). Ninguém confirma o envio pelo WhatsApp: o clique é o máximo que dá para saber.

O link que vai na mensagem leva `utm_source=secretaria` (ou `calculadora`) e o `utm_medium` de por onde saiu (`whatsapp`, `copia`, `compartilhar`). A página inicial guarda essa origem em `docpede:origem` e o cadastro do médico leva junto.
