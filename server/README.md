# API do Assistente AcheAqui

A API usa Node.js nativo e a Gemini Developer API por meio do método `generateContent`. A chave fica exclusivamente no servidor.

## Requisitos
- Node.js 20.19+ (compatível também com a versão necessária pelo Vite 8).
- Uma chave da Gemini API criada no Google AI Studio.
- O modelo padrão é `gemini-2.5-flash-lite`; confirme os limites e a disponibilidade na página de cotas do AI Studio.

## Configuração
1. Na raiz do projeto, copie `.env.example` para `.env`.
2. Preencha `GEMINI_API_KEY` com sua chave do Google AI Studio.
3. Opcionalmente, altere `GEMINI_MODEL` ou `API_PORT`.

## Execução
Em um terminal, execute `npm run server`.
Em outro terminal, execute `npm run dev`.

A API disponibiliza:
- `GET /api/health`: verificação de disponibilidade.
- `POST /api/chat`: recebe `{ "message": "...", "history": [] }`.

O histórico aceita apenas mensagens `user` e `assistant`, limitado às dez últimas entradas. O servidor recupera registros do arquivo `src/dados/orgaos.js` antes de chamar a IA. Se a informação não estiver no cadastro, o assistente deve declarar essa limitação.

A configuração do proxy do Vite encaminha `/api` para a API local durante o desenvolvimento.

## Plano gratuito e privacidade
O Google AI Studio oferece acesso gratuito sujeito a limites por modelo, projeto e região. Consulte as cotas atuais antes de publicar a aplicação. No plano gratuito, o Google informa que o conteúdo enviado pode ser usado para melhorar seus produtos; não envie dados pessoais ou sensíveis dos cidadãos.
