# AcheAqui — Guia de Serviços Municipais

**Atividade Curricular de Extensão — ACE 6 | Sistemas de Informação | Unicatólica | 2026.2**

## 1. Sobre o projeto

O AcheAqui é uma aplicação web desenvolvida no âmbito da Atividade Curricular de Extensão (ACE 6) do curso de Sistemas de Informação do Centro Universitário Católica de Quixadá — Unicatólica.

O projeto tem como finalidade facilitar o acesso da população às informações sobre órgãos públicos, secretarias, setores, unidades de atendimento e serviços disponíveis no município de Banabuiú, Ceará.

A plataforma reúne informações em um ambiente digital centralizado, intuitivo e acessível, contribuindo para a aproximação entre a população e os serviços públicos.

## 2. Equipe de desenvolvimento

**Instituição:** Centro Universitário Católica de Quixadá — Unicatólica.

**Curso:** Sistemas de Informação.

**Componente curricular:** Atividade Curricular de Extensão — ACE 6.

**Semestre:** 2026.2.

**Integrantes:**

- José Ivan Luz Ramos
- Pedro Rhuan de Oliveira Sales
- Júlio Henrique Rodrigues Fernandes
- Carlos Neuan Sampaio Silva
- Jonas Miguel de Oliveira Costa

## 3. Justificativa

A dificuldade de encontrar informações sobre endereços, setores e serviços públicos pode gerar deslocamentos desnecessários, perda de tempo e dificuldades no atendimento das necessidades da população.

O AcheAqui foi desenvolvido como uma proposta de solução tecnológica para esse problema, disponibilizando informações organizadas e ferramentas de pesquisa que auxiliam os cidadãos na identificação e localização dos serviços municipais.

A iniciativa busca aplicar os conhecimentos adquiridos durante a formação acadêmica na resolução de problemas reais da comunidade.

## 4. Objetivos

### 4.1. Objetivo geral

Desenvolver uma aplicação web que facilite o acesso da população às informações sobre os órgãos e serviços públicos disponíveis no município de Banabuiú–CE.

### 4.2. Objetivos específicos

- Centralizar informações sobre órgãos, secretarias e unidades de atendimento.
- Facilitar a localização dos serviços públicos.
- Disponibilizar ferramentas de pesquisa simples e intuitivas.
- Reduzir dificuldades relacionadas à busca de informações.
- Promover a inclusão digital e o exercício da cidadania.
- Contribuir para a melhoria da comunicação entre a população e a administração pública.
- Aplicar conhecimentos de desenvolvimento de software em benefício da comunidade.

## 5. Funcionalidades implementadas

- Interface responsiva para computadores, tablets e celulares.
- Cadastro inicial com 66 registros de órgãos e unidades de atendimento.
- Organização das informações em 17 categorias de navegação.
- Pesquisa por nome, setor, serviço e endereço.
- Visualização detalhada dos órgãos cadastrados.
- Identificação dos setores vinculados às secretarias.
- Organização dos órgãos por categoria e tipo de atendimento.
- Integração com o Google Maps para consulta de localização.
- Assistente virtual com IA do Google Gemini, apoiado na recuperação dos registros cadastrados.
- Navegação simplificada entre as categorias.
- Identificação de informações que ainda necessitam de confirmação.
- Consulta pública sem necessidade de cadastro ou autenticação.

## 6. Categorias disponíveis

A aplicação disponibiliza as seguintes categorias:

1. Saúde.
2. Educação.
3. Assistência Social.
4. Cultura.
5. Agricultura.
6. Pesca.
7. Infraestrutura e Obras.
8. Esporte.
9. Finanças.
10. Prefeitura e Administração.
11. Meio Ambiente.
12. Trânsito.
13. Água e Esgoto.
14. Educação Estadual.
15. Justiça Eleitoral.
16. Bancos e Empreendedorismo.
17. Todos os Serviços.

A organização por categorias permite ao cidadão localizar os órgãos e serviços de acordo com suas necessidades.

## 7. Assistente virtual

O AcheAqui possui um assistente virtual que permite ao cidadão realizar perguntas relacionadas aos órgãos e serviços disponíveis.

Exemplos de consultas:

- Onde fica o hospital?
- Onde posso emitir o Cartão SUS?
- Onde fica a Vigilância Sanitária?
- Onde fica o setor de tributação?
- Onde posso encontrar uma unidade de saúde?

O assistente utiliza a Gemini Developer API no servidor. Antes de gerar uma resposta, a API recupera registros relevantes do arquivo `src/dados/orgaos.js`, que permanece como fonte de verdade. O assistente deve informar quando o cadastro não contém a informação solicitada.

## 8. Integração com o Google Maps

A aplicação disponibiliza links para consulta da localização dos órgãos e unidades de atendimento no Google Maps.

A precisão da localização depende da confirmação dos endereços cadastrados.

## 9. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Desenvolvimento da interface |
| JavaScript | Lógica da aplicação |
| Vite | Desenvolvimento e compilação |
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e responsividade |
| ESLint | Análise estática do código |
| Node.js | Ambiente de desenvolvimento |
| npm | Gerenciamento de dependências |
| Git | Controle de versões |
| GitHub | Armazenamento e colaboração |
| Google Gemini API | Geração de respostas do assistente |
| Google Maps | Consulta de localização |

## 10. Estrutura do projeto

- `public/` — Arquivos públicos.
- `src/assets/` — Recursos visuais.
- `src/dados/orgaos.js` — Base de informações.
- `src/App.jsx` — Componente principal.
- `src/App.css` — Estilização da aplicação.
- `src/index.css` — Estilos globais.
- `src/main.jsx` — Inicialização da aplicação.
- `package.json` — Dependências e scripts.
- `README.md` — Documentação do projeto.

## 11. Instalação e execução

### Pré-requisitos

- Node.js em versão compatível com o Vite.
- npm.
- Git.
- Navegador atualizado.

### Clonar o repositório

`git clone https://github.com/neuandev/acheaqui.git`

### Acessar a pasta

`cd acheaqui`

### Instalar as dependências

`npm ci`

### Configurar a IA

1. Copie `.env.example` para `.env`.
2. Preencha `GEMINI_API_KEY` com sua chave criada no Google AI Studio. A chave deve permanecer somente no servidor e nunca deve ser adicionada ao Git.
3. Opcionalmente, configure `GEMINI_MODEL` (padrão: `gemini-2.5-flash-lite`).

### Executar a aplicação

Em um terminal, inicie a API: `npm run server`.

Em outro terminal, inicie o frontend: `npm run dev`.

O Vite encaminha as chamadas `/api` para `http://localhost:3001`. A rota `GET /api/health` verifica a API e `POST /api/chat` recebe a pergunta e o histórico recente.

Endereço padrão de acesso local:

http://localhost:5173

No Windows, caso existam restrições de execução de scripts no PowerShell, utilize `npm.cmd` no lugar de `npm`.

## 12. Qualidade e validação

Comandos de verificação:

- `npm run lint` — Análise estática do código.
- `npm run build` — Compilação para produção.
- `npm run preview` — Visualização da versão compilada.
- `npm audit` — Verificação de vulnerabilidades.

A validação automatizada deve ser executada antes da publicação. A revisão das vulnerabilidades das dependências permanece pendente.

## 13. Atualização das informações

Os dados dos órgãos, secretarias, setores e unidades de atendimento são armazenados no arquivo `src/dados/orgaos.js`.

Essa estrutura permite a inclusão de novos registros, atualização de endereços e ampliação dos serviços disponíveis.

O Git e o GitHub permitem acompanhar o histórico das alterações realizadas.

## 14. Segurança e privacidade

A versão atual foi desenvolvida como uma aplicação de consulta pública.

- Não exige cadastro de usuários.
- Não possui banco de dados externo.
- Não possui painel administrativo.
- Não solicita senhas dos cidadãos.
- Não implementa coleta de dados pessoais.
- Não permite que visitantes alterem diretamente os registros publicados.

A chave da Gemini API permanece no servidor. O plano gratuito do Google AI Studio pode utilizar os dados enviados para melhoria dos produtos; portanto, não envie dados pessoais ou sensíveis. A revisão de segurança deverá ser realizada antes da disponibilização pública da aplicação.

## 15. Impacto social

O AcheAqui busca contribuir para:

- Democratização do acesso à informação.
- Redução de deslocamentos desnecessários.
- Economia de tempo.
- Inclusão digital.
- Fortalecimento da cidadania.
- Aproximação entre população e administração pública.
- Integração entre universidade, tecnologia e comunidade.

## 16. Melhorias futuras

- Transformação em Progressive Web App (PWA).
- Instalação em dispositivos Android e iOS.
- Publicação na internet.
- Funcionamento offline.
- Divulgação por QR Code.
- Inclusão de telefones e WhatsApp institucionais.
- Cadastro de horários de atendimento.
- Ampliação da base de informações.
- Implementação de banco de dados.
- Desenvolvimento de painel administrativo.
- Autenticação e controle de acesso administrativo.
- Aprimoramento do assistente virtual.
- Melhoria contínua da segurança e acessibilidade.
- Expansão para outros municípios.

## 17. Situação atual do projeto

A aplicação possui uma versão funcional destinada à apresentação acadêmica e à validação da proposta de extensão.

A versão contempla 66 registros cadastrados, 17 categorias de navegação, sistema de pesquisa, assistente virtual integrado à Gemini API com recuperação na base local, consulta detalhada dos órgãos e integração com o Google Maps.

As informações poderão ser complementadas e corrigidas conforme a confirmação dos dados junto aos órgãos responsáveis.

O AcheAqui constitui uma iniciativa acadêmica e não substitui os canais oficiais de atendimento da administração pública.

## 18. Repositório do projeto

https://github.com/neuandev/acheaqui

## 19. Considerações finais

O AcheAqui representa uma iniciativa de inovação tecnológica voltada à cidadania, à inclusão digital e à melhoria do acesso aos serviços públicos.

Desenvolvido inicialmente para Banabuiú–CE, o projeto apresenta possibilidades de evolução e ampliação, reforçando o papel da extensão universitária na aplicação dos conhecimentos acadêmicos em benefício da comunidade.

---

**AcheAqui — Aproximando o cidadão dos serviços públicos.**

**Centro Universitário Católica de Quixadá — Unicatólica**

**Sistemas de Informação — ACE 6 — 2026.2**

**Banabuiú — Ceará — Brasil**
