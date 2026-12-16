# Política de Privacidade · conferência com o sistema

> **Rascunho para revisão jurídica — não adotado.**
> O texto que vale é o publicado em `privacidade/index.html` (versão de 13/12/2026). Este arquivo só aponta diferenças e sugere texto.

Feito em 15/12/2026. A Política publicada foi comparada com as regras do sistema (`AGENTS.md` do repositório do sistema, ramo `lancamento/estabilidade-1612`) e com os serviços que as funções do servidor de fato chamam (`supabase/functions/`). Pontos que precisam de decisão ou de conferência técnica estão marcados com **[decidir]** ou **[conferir]**.

## Resumo

| # | Assunto | Situação | Gravidade |
|---|---|---|---|
| 1 | Código de 6 números no WhatsApp | A Política diz que existe; o sistema **não usa** desde 06/12/2026 | **Alta**: texto falso sobre segurança |
| 2 | Asaas (pagamentos) | Não aparece na lista de compartilhamento | **Alta** |
| 3 | Provedor do WhatsApp (YCloud) | A Política cita só "WhatsApp (Meta)" | Média |
| 4 | Clínicas e sigilo entre médicos | Não descrito | **Alta** |
| 5 | Voz do médico (biometria) e gravação da consulta | Não descrito | **Alta** (dado sensível) |
| 6 | Painel da administração do Docpede | Não descrito | Média |
| 7 | O que fica no aparelho | Faltam rascunho da evolução, tema, origem e cupom do site | Média |
| 8 | Preço dos remédios calculado no aparelho | Não descrito (é ponto positivo) | Baixa |
| 9 | Avisos no celular (Web Push) | Não cita os serviços de aviso da Apple/Google | Baixa |
| 10 | Consultas públicas (CNPJ, CNES) | BrasilAPI e base do Ministério da Saúde não aparecem | Baixa |
| 11 | Ficha achada só com CPF + nascimento | Não descrito (proteção real) | Baixa |
| 12 | Endereço de exclusão de conta | Aponta para `docpede.github.io/app/...` | Baixa |
| 13 | Retenção da conta por CRM | Não descrito | Média |
| 14 | WhatsApp de fora do Brasil | Não descrito | Baixa |

## Divergências e texto sugerido

### 1. Documento abre sem código no WhatsApp

**Hoje a Política diz** ("Em poucas palavras" e seção 5): "O documento só abre com um código de 6 números mandado ao WhatsApp do pedido" e "Protocolo e data de nascimento sozinhos mostram só a situação".

**O sistema faz:** desde 06/12/2026 o paciente não recebe código em nenhum momento. O documento (PDF) abre com **protocolo do pedido + CPF + data de nascimento**, conferidos no servidor. Depois de 5 erros, aquele pedido trava por um tempo. Os links dos arquivos expiram em minutos.

**Texto sugerido** (resumo e seção 5):

> O documento só abre com três informações juntas: o protocolo do pedido, o CPF e a data de nascimento do paciente, conferidos no servidor. Depois de 5 tentativas erradas, o pedido fica travado por um tempo. O link do arquivo vale poucos minutos.

### 2. Asaas não está na lista de compartilhamento

**Hoje:** a seção 4 não cita nenhuma empresa de pagamento (os Termos falam em "empresa de pagamentos parceira").

**O sistema faz:** a assinatura dos médicos e a cobrança dos pacientes passam pela Asaas. O cartão é digitado só na página da Asaas; o Docpede não recebe dados do cartão.

**Texto sugerido** (novo item na seção 4):

> **Asaas:** instituição de pagamento que processa a assinatura do consultório e, quando o médico cobra pelo pedido, o pagamento do paciente. Recebe os dados necessários para a cobrança **[conferir quais: nome, CPF, e-mail e/ou WhatsApp do pagador]** e o valor. Os dados do cartão são digitados só na página da Asaas; o Docpede não os recebe nem guarda.

### 3. Provedor do WhatsApp

**Hoje:** "WhatsApp (Meta): recebe o número do pedido e uma mensagem neutra com o código ou o aviso de atualização."

**O sistema faz:** as mensagens saem por um provedor oficial da API do WhatsApp (YCloud, `api.ycloud.com`), que entrega à Meta. A mensagem não tem código (ver item 1) e só diz "Seu pedido foi atualizado" e o protocolo. O link é o neutro (`docpede.com.br/app/c/<código>`), sem o nome do médico.

**Texto sugerido:**

> **WhatsApp:** as mensagens são enviadas por um provedor oficial da API do WhatsApp (YCloud), que as entrega pela Meta. Eles recebem o número de WhatsApp e uma mensagem neutra: "Seu pedido foi atualizado", o protocolo e um link que não mostra o nome do médico. A mensagem nunca diz remédio, tipo de documento, especialidade ou nome do médico.

**[conferir]** onde a YCloud processa os dados (transferência internacional, LGPD art. 33).

### 4. Clínicas e sigilo entre médicos

**Hoje:** "Cada consultório só vê os próprios pacientes." Não fala de clínica com vários médicos.

**O sistema faz (decisão de 15/12/2026):** na clínica, cada médico vê só os seus pacientes, pedidos e o prontuário que escreveu; a recepção vê os pedidos dos médicos a que está ligada; a gestão vê só números somados (sem nome, CPF, documento ou remédio). Outro médico só vê pelo **compartilhamento** feito pelo médico responsável, com motivo, prazo e registro de cada abertura. CPF repetido só mostra o nome a quem vê aquele paciente.

**Texto sugerido** (resumo e nova seção "Na clínica"):

> Na clínica com vários médicos, cada médico vê só os próprios pacientes. A recepção vê os pedidos dos médicos com quem trabalha. A gestão da clínica vê apenas números somados, sem nome, CPF, documento ou remédio. Outro médico só vê um paciente se o médico responsável compartilhar, informando o motivo e o prazo; cada abertura fica registrada.

**[decidir]** quem é o controlador na clínica (a clínica, o médico, ou ambos). A seção 1 da Política hoje fala só em "o médico ou o consultório".

### 5. Voz do médico e gravação da consulta

**Hoje:** a Política não fala de gravação, transcrição nem voz. Só a pergunta frequente da página inicial menciona.

**O sistema faz:**

- a transcrição da consulta é feita **no próprio aparelho**; o som não sai do aparelho para outra empresa;
- para separar quem fala, o sistema reconhece a voz do médico por uma **impressão de voz** calculada no aparelho; essa impressão e algumas palavras do médico ficam guardadas no Docpede (`medico_vozes`), visíveis só para o próprio médico. Impressão de voz é **dado biométrico** (dado pessoal sensível, LGPD art. 5º, II);
- a gravação só é guardada na ficha, em pasta privada do médico, e só depois de ele marcar que o paciente concordou;
- o rascunho da evolução fica no aparelho do médico até salvar, descartar, sair da conta ou 20 horas (ver item 7).

**Texto sugerido** (nova seção "Consulta gravada e voz"):

> Quando o médico usa a transcrição da consulta, o som é transformado em texto no próprio celular ou computador e não é enviado a outra empresa. A gravação só é guardada na ficha do paciente, em pasta privada do médico, se o médico marcar que o paciente concordou.
>
> Para separar a fala do médico da fala do paciente, o Docpede guarda uma impressão da voz do médico (um conjunto de números calculado no aparelho, que não permite ouvir a voz). Ela é dado biométrico, fica visível só para o próprio médico, é usada só para isso e é apagada quando ele pedir ou excluir a conta. **[conferir se a exclusão da conta apaga `medico_vozes`]**

**[decidir]** base legal do tratamento da impressão de voz do médico (consentimento específico, LGPD art. 11, I, parece o caminho) e se a tela pede esse consentimento de forma destacada. **[decidir]** se a pergunta "o paciente concordou" precisa de registro mais forte.

### 6. Painel da administração do Docpede

**Hoje:** não descrito.

**O sistema faz:** a administração do Docpede tem um painel que mostra os profissionais cadastrados (nome, CRM, WhatsApp do médico, plano, situação do CRM) para falar com eles e liberar ou bloquear contas. **Nunca mostra pedido, paciente nem documento.** Cada abertura do painel fica registrada. A origem do cadastro (de onde o médico veio, ex.: anúncio, link com marca `utm_`) é guardada e lida só pelo servidor. Os números de dinheiro são só do Docpede.

**Texto sugerido** (seção 1 ou nova seção "Quem do Docpede vê o quê"):

> A equipe de administração do Docpede vê os dados de cadastro dos médicos e consultórios (nome, CRM, contato, plano e situação da conta) para dar suporte, cobrar a assinatura e liberar ou bloquear contas. Ela não vê pedidos, pacientes nem documentos. Cada acesso ao painel da administração fica registrado. Também guardamos de onde o médico chegou ao Docpede (por exemplo, um anúncio ou um link de parceiro), para saber quais canais funcionam.

### 7. O que fica no aparelho

**Hoje (seção 8):** "Usamos só o armazenamento necessário: o login da equipe e, no celular do paciente, a lista dos protocolos."

**O sistema e o site fazem também:**

- **Rascunho da evolução** do médico (IndexedDB, por médico e paciente), apagado ao salvar, descartar, sair da conta ou em 20 horas. É dado de saúde guardado no aparelho do médico.
- **Tema** escolhido no painel (só a palavra "claro" ou "escuro").
- **Site de vendas:** guarda no navegador de onde a pessoa veio (`docpede:origem`: marcas `utm_`, anúncio, site anterior) e o cupom do link (`docpede:cupom`), enviados ao sistema no primeiro acesso.
- **App instalado (PWA):** guarda só a casca do app (telas e ícones), nunca documento ou resposta do servidor.

**Texto sugerido** (substituir o 1º parágrafo da seção 8):

> Usamos só o armazenamento necessário para o sistema funcionar, sem cookies de propaganda nem de rastreamento:
> - no aparelho da equipe: o login, a escolha de tema claro ou escuro e, para o médico, o rascunho da evolução da consulta em andamento, apagado ao salvar, ao descartar, ao sair da conta ou sozinho em 20 horas, para a consulta não se perder se a página fechar;
> - no celular do paciente: só a lista dos protocolos dos seus pedidos e as telas do app;
> - no site docpede.com.br: de onde a pessoa chegou (por exemplo, um anúncio) e o cupom do link, para o médico receber o desconto e para sabermos quais canais funcionam. Essas informações só saem do navegador quando a pessoa cria a conta.

**[decidir]** se "não usamos ferramentas de rastreamento" (resumo) continua correto com a origem do cadastro; sugestão: "não usamos ferramentas de rastreamento de terceiros nem anúncios".

### 8. Preço dos remédios calculado no aparelho

**Hoje:** não descrito.

**O sistema faz:** o preço máximo (tabela CMED da Anvisa) e o custo do mês são calculados no próprio aparelho com tabelas públicas; nada do paciente sai do aparelho para isso.

**Texto sugerido** (seção 5):

> O preço máximo dos remédios mostrado ao paciente é calculado no próprio aparelho, com a tabela pública da Anvisa. Nenhum dado do paciente é enviado para isso.

### 9. Avisos no celular

**Hoje:** a Política fala do WhatsApp, mas não dos avisos do navegador/app.

**O sistema faz:** avisos Web Push com texto neutro ("Seu pedido foi atualizado" e o protocolo), entregues pelos serviços de aviso do navegador (Apple, Google, Mozilla).

**Texto sugerido** (seção 4):

> **Serviços de aviso do celular (Apple, Google e outros navegadores):** se você aceitar receber avisos, eles entregam uma mensagem neutra, sem remédio, tipo de documento, especialidade ou nome do médico.

### 10. Consultas públicas de cadastro

**Hoje:** cita ViaCEP e Consultar.IO.

**O sistema faz também:** consulta o CNPJ na **BrasilAPI** e o estabelecimento (CNES) na base aberta do **Ministério da Saúde**, só com o número informado pelo consultório. A Consultar.IO é paga por consulta e só é chamada no cadastro do médico.

**Texto sugerido** (seção 4):

> **BrasilAPI e base aberta do Ministério da Saúde (CNES):** recebem só o CNPJ ou o código CNES do consultório, para completar o cadastro. Nenhum dado de paciente.

### 11. Ficha do paciente achada só com CPF + nascimento

**Hoje:** não descrito.

**O sistema faz (15/12/2026):** pelo link do médico, sem login, a ficha de quem já é paciente só é achada com CPF **e** data de nascimento iguais. Se o CPF bater e a data não, a ficha antiga não é tocada, o que chegou vai para uma ficha nova marcada "Conferir" e a resposta é igual à de um paciente novo. O cadastro pelo link não mostra nada que já esteja guardado.

**Texto sugerido** (seção 5):

> Quem usa o link do médico não vê dados já guardados. Saber o CPF de alguém não basta para escrever na ficha dessa pessoa nem para descobrir se ela é paciente: o sistema exige também a data de nascimento, e na dúvida separa os dados para o médico conferir.

### 12. Endereço de exclusão de conta

**Hoje (seção 7):** `docpede.github.io/app/excluir-conta`.

**Hoje o sistema fica em:** `docpede.com.br/app` (o endereço antigo redireciona).

**Texto sugerido:** trocar por `docpede.com.br/app/excluir-conta`. **[conferir]** que a rota existe com esse nome.

### 13. Retenção da conta pelo CRM

**Hoje:** a seção 4 cita a Consultar.IO, mas não o efeito.

**O sistema faz:** se a consulta disser que o CRM não existe ou não está ativo, a conta fica retida até a administração liberar. Sem a consulta, o cadastro segue e a verificação fica pendente.

**Texto sugerido** (seção 3, para médicos):

> Conferimos o CRM informado em base pública para evitar que alguém se passe por médico. Se o registro não for encontrado ou não estiver ativo, a conta pode ficar retida até a situação ser esclarecida.

### 14. WhatsApp de fora do Brasil

**O sistema faz:** aceita número de outros países, guardado no formato internacional.

**Texto sugerido** (seção 2, onde fala do WhatsApp): sem mudança de sentido; acrescentar "do Brasil ou de outro país". Se a mensagem sair para fora do país, conferir com a YCloud se há transferência internacional (item 3).

## Pontos que estão certos e podem ficar

- Separação de cada consultório no banco; chaves só no servidor; links de arquivo que expiram em minutos; exclusão lógica; prazo de 20 anos do prontuário (Lei 13.787/2018).
- Avisos e WhatsApp sem remédio, tipo de documento, especialidade ou nome do médico.
- Memed recebendo nome, nascimento e CPF do paciente para a receita.
- Supabase como local de guarda **[conferir]** se o projeto de produção está mesmo na região de São Paulo.
- Face ID e digital conferidos pelo aparelho; documento aberto no app apagado em até 10 minutos.
- Exclusão de conta pelo próprio usuário, com nome e CRM mantidos só no registro do atendimento.

## Para o advogado conferir

1. Controlador na clínica (item 4) — precisa bater com os Termos (`termos-proposta.md`, seção 14-A).
2. Base legal e consentimento da impressão de voz do médico (item 5).
3. Transferência internacional por YCloud, Asaas, serviços de aviso e Google (LGPD art. 33).
4. Se a Política precisa nomear um encarregado (DPO) e um canal de contato próprio para pedidos de titulares.
5. Se a frase "não usamos ferramentas de rastreamento" pode ficar com a origem do cadastro guardada (item 7).
