# Hair Day — Agenda para barbearias 

![Logo do projeto](./src/assets/logo.svg)

Aplicação web para agendamento de atendimentos em barbearias, com seleção de data e horário, listagem dos agendamentos por período e cancelamento. Os dados são consumidos de uma API local simulada com JSON Server.

## Preview da aplicação

![Preview da aplicação](./screenshots/project-visualization.gif)

## Funcionalidades

- Agendamento com data, horário e nome do cliente.
- Seleção de datas a partir do dia atual.
- Bloqueio de horários já ocupados ou que já passaram.
- Listagem dos agendamentos do dia selecionado, separados por período.
- Cancelamento de agendamentos com confirmação.

## Períodos de atendimento

| Período | Horários |
|---|---|
| Manhã | 09h às 12h |
| Tarde | 13h às 17h |
| Noite | 18h às 21h |

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Day.js para manipulação de datas
- JSON Server para simular a API
- Webpack para empacotamento e servidor de desenvolvimento
- Babel para compatibilidade do JavaScript

## O que aprendi

- **Disponibilidade de horários:** cruzar os agendamentos do dia com a hora atual para bloquear horários ocupados ou passados.
- **Erros de API:** o `fetch` não lança exceção em respostas como 404 ou 500, por isso é preciso verificar `response.ok`.
- **Organização:** separar o código em módulos de interface, serviços e utilitários.
- **Build:** configurar o Webpack com loaders e plugins.

## Como executar

### Pré-requisitos

- Git
- Node.js 18.3 ou superior (o npm já vem incluído)

### Instalação

1. Clone este repositório:
  ```bash
  git clone https://github.com/JosemarTorres/hairday-project.git
  ```

2. Acesse a pasta do projeto:
  ```bash
  cd hairday-project
  ```

3. Instale as dependências:
  ```bash
  npm install
  ```

### Execução
A aplicação precisa de dois terminais abertos na pasta do projeto.

1. No primeiro, inicie a API (porta 3333):
  ```bash
  npm run server
  ```

2. No segundo, inicie a aplicação (porta 3000):
  ```bash
  npm run dev
  ```

O navegador abre automaticamente em http://localhost:3000.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run server` | Inicia a API simulada, salvando os dados em `server.json` |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera os arquivos do projeto na pasta `dist` |

## Autor

**Josemar Torres**

Projeto desenvolvido durante um curso.

[LinkedIn](https://www.linkedin.com/in/josemartorres/) · [GitHub](https://github.com/JosemarTorres)
