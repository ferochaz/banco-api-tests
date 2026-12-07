# Banco API Tests

[![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)](https://nodejs.org/)
[![Mocha](https://img.shields.io/badge/Test%20Framework-Mocha-brown?logo=mocha)](https://mochajs.org/)
[![Chai](https://img.shields.io/badge/Assertions-Chai-orange)](https://www.chaijs.com/)
[![Supertest](https://img.shields.io/badge/API%20Testing-Supertest-blue)](https://github.com/ladjs/supertest)
[![Mochawesome](https://img.shields.io/badge/Reports-Mochawesome-purple)](https://github.com/adamgruber/mochawesome)

Projeto de **Automação de Testes de API REST**, desenvolvido com JavaScript e Node.js, utilizando Mocha, Chai e Supertest para estruturar, executar e validar testes automatizados de serviços de uma aplicação bancária.

O projeto tem como objetivo aplicar práticas de Quality Assurance (QA) por meio da automação de testes de API, contribuindo para a validação do comportamento dos serviços, identificação de possíveis falhas e verificação da qualidade das respostas disponibilizadas pela aplicação.

---

## Índice

- [Sobre o projeto](#sobre-o-projeto)
- [Objetivos dos testes](#objetivos-dos-testes)
- [Tecnologias e ferramentas](#tecnologias-e-ferramentas)
- [Arquitetura do projeto](#arquitetura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e configuração](#instalação-e-configuração)
- [Execução dos testes](#execução-dos-testes)
- [Relatórios de execução](#relatórios-de-execução)
- [Boas práticas de automação](#boas-práticas-de-automação)
- [Evoluções futuras](#evoluções-futuras)
- [Autor](#autor)

---

## Sobre o projeto

O **Banco API Tests** é um projeto de automação de testes voltado à validação de APIs, utilizando uma estrutura baseada em JavaScript e ferramentas amplamente utilizadas no mercado de Quality Assurance.

A automação utiliza requisições HTTP para interagir com os serviços da aplicação e verificar seus comportamentos por meio de validações automatizadas.

A estrutura foi organizada para separar os arquivos de teste, dados utilizados durante a execução e funções auxiliares, facilitando a manutenção e a evolução da automação.

O projeto também utiliza o Mochawesome para geração de relatórios de execução, permitindo visualizar os resultados dos testes e acompanhar eventuais falhas.

## Objetivos dos testes

O projeto tem como principais objetivos:

- Automatizar a validação de serviços de uma API bancária.
- Verificar o comportamento das requisições HTTP.
- Validar as respostas retornadas pelos serviços.
- Identificar possíveis inconsistências e falhas na comunicação entre sistemas.
- Aplicar validações automatizadas utilizando bibliotecas de asserção.
- Organizar os testes de forma estruturada e reutilizável.
- Gerar relatórios que facilitem a análise dos resultados das execuções.

## Tecnologias e ferramentas

| Tecnologia | Aplicação no projeto |
|---|---|
| JavaScript | Linguagem utilizada no desenvolvimento da automação. |
| Node.js | Ambiente de execução dos testes automatizados. |
| Mocha | Framework responsável pela organização e execução dos testes. |
| Chai | Biblioteca utilizada para realizar asserções e validar resultados. |
| Supertest | Biblioteca utilizada para realizar requisições HTTP e testar APIs. |
| Dotenv | Gerenciamento de variáveis de ambiente. |
| Mochawesome | Geração de relatórios de execução dos testes. |
| npm | Gerenciamento de dependências e execução dos scripts. |

## Arquitetura do projeto

A estrutura do repositório está organizada nos seguintes diretórios e arquivos:

```text
banco-api-tests/
│
├── fixtures/
│   └── Dados de apoio utilizados nos testes
│
├── helpers/
│   └── Funções auxiliares e recursos reutilizáveis
│
├── mochawesome-report/
│   └── Relatórios de execução dos testes
│
├── test/
│   └── Arquivos de testes automatizados
│
├── .env
│
├── .gitignore
│
├── package.json
│
└── package-lock.json
```

### Descrição dos diretórios

**fixtures/**

Diretório destinado ao armazenamento de dados de apoio utilizados durante a execução dos testes, permitindo organizar informações e entradas necessárias para as validações.

**helpers/**

Contém recursos auxiliares que podem ser reutilizados pelos testes, contribuindo para evitar duplicação de código e facilitar a manutenção da automação.

**test/**

Diretório principal dos testes automatizados, contendo os arquivos responsáveis pela execução dos cenários de teste.

Os arquivos seguem a convenção de nomenclatura `*.test.js`.

**mochawesome-report/**

Diretório destinado aos relatórios de execução dos testes, permitindo consultar os resultados e as informações disponibilizadas pelo reporter Mochawesome.

### Arquivos de configuração

**package.json**

Arquivo responsável por definir as dependências do projeto e os scripts de execução.

**package-lock.json**

Arquivo que registra as versões resolvidas das dependências, contribuindo para a consistência do ambiente de execução.

**.env**

Arquivo destinado à configuração de variáveis de ambiente utilizadas pela automação.

**.gitignore**

Arquivo responsável por definir os arquivos e diretórios que não devem ser versionados no Git.

---

## Pré-requisitos

Para executar o projeto, é necessário possuir:

- Node.js instalado.
- npm (gerenciador de pacotes do Node.js).
- Git instalado.
- Acesso à API que será utilizada durante os testes.
- Configurações de ambiente necessárias para a comunicação com a API.

## Instalação e configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/ferochaz/banco-api-tests.git
```

### 2. Acessar o diretório do projeto

```bash
cd banco-api-tests
```

### 3. Instalar as dependências

```bash
npm install
```

Esse comando instala as dependências definidas no `package.json`, incluindo Mocha, Chai, Supertest, Dotenv e Mochawesome.

### 4. Configurar as variáveis de ambiente

O projeto possui um arquivo `.env` destinado às configurações de ambiente.

Verifique as variáveis necessárias para a execução dos testes e configure os respectivos valores de acordo com o ambiente da API.

**Importante:** não compartilhe credenciais, tokens ou informações sensíveis no repositório público.

---

## Execução dos testes

O projeto utiliza o Mocha como framework de execução dos testes automatizados.

Para executar a suíte de testes, utilize:

```bash
npm test
```

O comando executa o script definido no `package.json`:

```bash
mocha ./test/**/*.test.js --timeout=200000 --reporter mochawesome
```

### Parâmetros de execução

| Parâmetro | Descrição |
|---|---|
| `./test/**/*.test.js` | Localiza os arquivos de teste com a extensão `.test.js` dentro do diretório de testes e suas subpastas. |
| `--timeout=200000` | Define o tempo limite de execução de cada teste em 200.000 milissegundos (200 segundos). |
| `--reporter mochawesome` | Define o Mochawesome como ferramenta de geração dos relatórios de execução. |

---

## Relatórios de execução

O projeto utiliza o **Mochawesome** para disponibilizar relatórios dos testes automatizados.

Os relatórios permitem acompanhar informações como:

- Quantidade de testes executados.
- Testes aprovados (Passed).
- Testes reprovados (Failed).
- Tempo de execução.
- Detalhes das falhas identificadas.

Essa funcionalidade facilita a análise dos resultados e contribui para a documentação das evidências de teste.

Os arquivos de relatório estão organizados no diretório:

```text
mochawesome-report/
```

---

## Boas práticas de automação

O projeto utiliza uma estrutura que permite aplicar conceitos importantes para a manutenção de uma suíte de testes automatizados:

- **Reutilização de código:** utilização de diretórios auxiliares para centralizar funcionalidades compartilhadas.
- **Organização dos testes:** separação dos arquivos de teste em diretório específico.
- **Gerenciamento de configurações:** utilização de variáveis de ambiente.
- **Validação automatizada:** utilização de asserções para verificar os resultados das requisições.
- **Evidências de execução:** geração de relatórios para acompanhamento dos resultados.

---

## Evoluções futuras

Algumas melhorias que podem ampliar a cobertura e a maturidade da automação:

- Ampliação da cobertura de testes positivos e negativos.
- Validação de códigos de status HTTP.
- Validação da estrutura e dos atributos dos objetos JSON.
- Testes de contratos e schemas das respostas.
- Testes de autenticação e autorização.
- Validação de regras de negócio.
- Implementação de testes de integração.
- Integração com pipelines de CI/CD utilizando GitHub Actions.
- Aprimoramento dos relatórios e evidências de execução.

---

## Autor

**Ferochaz**

Projeto desenvolvido com foco em automação de testes de API e aplicação de conhecimentos em Quality Assurance (QA).

**Repositório:**  
https://github.com/ferochaz/banco-api-tests

---

*Este projeto possui finalidade de estudo e demonstração de conhecimentos em automação de testes de software.*
