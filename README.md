# Mesma Prateleira

[![CI — Integração Contínua](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/ci.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/deploy.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/deploy.yml)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=carloskvasir_mesma-prateleira&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=carloskvasir_mesma-prateleira)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=carloskvasir_mesma-prateleira&metric=coverage)](https://sonarcloud.io/summary/new_code?id=carloskvasir_mesma-prateleira)

Aplicação Web (SPA) leve, estática e responsiva para comparar preços de produtos de diferentes pesos, volumes ou quantidades na mesma base (**R$/kg**, **R$/L** ou **R$/un**), desenvolvida para a **Atividade Prática 1** da disciplina **IC18SW** (UTFPR – Câmpus Dois Vizinhos).

- **Autor:** Carlos Kvasir
- **LinkedIn:** [linkedin.com/in/carloskvasir](https://www.linkedin.com/in/carloskvasir)
- **GitHub:** [@carloskvasir](https://github.com/carloskvasir)
- **Contato:** gpg@kvasir.dev
- **Repositório:** https://github.com/carloskvasir/mesma-prateleira
- **Deploy (GitHub Pages):** https://carloskvasir.github.io/mesma-prateleira/

![Preview da aplicação Mesma Prateleira](docs/evidencias/preview.png)

## Sobre o projeto

O **Mesma Prateleira** é um comparador de preço por unidade pensado para uso rápido com uma mão só no corredor do supermercado. Em vez de exigir contas de cabeça com pesos quebrados ou embalagens de tamanhos diferentes, o aplicativo coloca todas as opções "na mesma prateleira", destacando em tempo real qual item entrega o menor custo efetivo e qual o percentual de economia em relação às alternativas.

A versão inicial (V1) é 100% client-side, sem necessidade de backend, utilizando estado local, exemplos em JSON e persistência de histórico via `localStorage`, pronta para publicação estática em Cloudflare Pages (`public/_redirects`) ou GitHub Pages.

## Problema que o serviço pretende resolver

Nas gôndolas de supermercado, consumidores enfrentam frequentemente distorções de preço e **reduflação** (*shrinkflation*): embalagens reduzidas (por exemplo, de 500 g para 400 g ou de 1 L para 900 ml) que aparentam estar mais baratas no valor de etiqueta, mas custam significativamente mais por quilo ou por litro.

Mesmo quando há etiquetas de preço por unidade na prateleira, elas costumam ser pequenas, inconsistentes entre marcas ou ausentes em promoções e fardos. O **Mesma Prateleira** resolve essa fricção oferecendo uma calculadora instantânea, clara e à prova de erros de conversão entre grandezas (`g` vs `kg`, `ml` vs `L` e `un`).

## Público-alvo

- **Consumidores em geral** que desejam economizar nas compras recorrentes de supermercado, farmácia e atacarejo.
- **Famílias e estudantes universitários** com orçamento controlado que comparam marcas, tamanhos econômicos e pacotes promocionais.
- **Pequenos comerciantes e compradores de insumos** que precisam validar rapidamente o melhor custo-benefício entre fornecedores e embalagens.

## Funcionalidades

- **Comparador em tempo real (`/`):**
  - Inicia com dois cards prontos para digitação rápida (`inputMode="decimal"` para teclado numérico no celular e suporte a vírgula ou ponto).
  - Permite adicionar quantos produtos forem necessários (`+ Adicionar produto`) e remover itens excedentes.
  - Equaliza automaticamente **Massa** (`g` e `kg` → `R$/kg`), **Volume** (`ml` e `L` → `R$/L`) e **Unidade** (`un` → `R$/un`).
  - Detecta e bloqueia comparações inválidas entre grandezas incompatíveis (ex.: massa com volume), oferecendo ajuste rápido com um clique.
  - Exibe banner de destaque com o vencedor, preço equalizado, percentual de economia em relação à segunda opção e ranking ordenado.
  - Botão **Carregar exemplo** com cenários reais de supermercado (`src/data/presets.json`).
- **Histórico local (`/historico`):**
  - Salva comparações no `localStorage` com título opcional e data/hora.
  - Permite reabrir qualquer comparação salva diretamente no comparador ou excluir registros.
- **Página Sobre (`/sobre`):**
  - Explica o funcionamento do app, o conceito de reduflação e demonstra de forma transparente o espaço reservado para monetização futura (`AdSlotMock`).
- **Navegação SPA:**
  - Transições instantâneas entre Comparador, Histórico e Sobre sem recarregamento de página, com fallback SPA configurado para Cloudflare Pages (`public/_redirects`).

## Tecnologias utilizadas

- **React 19** + **TypeScript** (tipagem estrita)
- **Vite** (bundler e servidor de desenvolvimento)
- **Tailwind CSS v4** (estilização mobile-first)
- **React Router** (`react-router-dom`) para roteamento SPA
- **Lucide React** para ícones leves em SVG
- **Vitest** para testes unitários da regra de negócio (`src/utils/equalizer.test.ts`)
- **ESLint** para padronização e qualidade de código
- **Intl.NumberFormat** (`pt-BR` / `BRL`) para formatação monetária e de datas

## Possibilidades de monetização

Para manter a ferramenta gratuita e útil ao consumidor sem comprometer a usabilidade, o produto prevê caminhos sustentáveis de monetização:

- **Ofertas patrocinadas equalizadas:** espaços discretos e identificados (demonstrados no componente `AdSlotMock`) onde supermercados e atacarejos locais podem divulgar ofertas da semana já apresentadas com preço por `kg`, `L` ou `un`.
- **Links de afiliados:** redirecionamento opcional para compras online em marketplaces e redes parceiras quando houver oferta com melhor preço unitário.
- **Versão Pro / Listas inteligentes (futuro):** recursos avançados opcionais, como listas de compras sincronizadas em nuvem, histórico de variação de preços por estabelecimento e leitura de etiquetas por câmera (OCR).

## Como executar o projeto localmente

### Pré-requisitos

- **Node.js** 20+ e **npm** instalados.

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/carloskvasir/mesma-prateleira.git
cd mesma-prateleira

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível no endereço exibido no terminal (por padrão `http://localhost:5173`).

### Outros comandos úteis

```bash
# Executar testes unitários da lógica de equalização
npm test

# Verificar lint
npm run lint

# Gerar build de produção estático em dist/
npm run build

# Visualizar localmente o build de produção
npm run preview
```

## Integração Contínua

O projeto conta com um pipeline automatizado de Integração Contínua (CI) para validar automaticamente cada alteração enviada ao repositório, garantindo que testes, lint e build de produção continuem íntegros.

### Ferramenta utilizada

- **GitHub Actions**, configurado no arquivo [`.github/workflows/ci.yml`](.github/workflows/ci.yml) (além do workflow de publicação contínua no GitHub Pages em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

### Quando o pipeline é executado

O workflow `ci.yml` é disparado automaticamente em dois eventos:

- **`push`** na branch `main`;
- **`pull_request`** direcionado à branch `main`.

### Etapas do pipeline

1. **Checkout do repositório** (`actions/checkout@v5`): baixa o código-fonte da revisão atual.
2. **Configuração do ambiente Node.js** (`actions/setup-node@v5`): prepara o Node.js 24 com cache do `npm`.
3. **Instalação das dependências** (`npm ci`): instala exatamente as versões travadas em `package-lock.json`.
4. **Testes unitários** (`npm test`): valida a regra de negócio de equalização com Vitest.
5. **Verificação de lint** (`npm run lint`): executa o ESLint em todo o projeto.
6. **Build de produção** (`npm run build`): executa checagem de tipos (`tsc -b`) e gera o pacote estático (`vite build`).

```text
Push / Pull Request (main)
        │
        ▼
    Checkout
        │
        ▼
  npm ci (Dependências)
        │
        ▼
  Testes + Lint + Build
        │
        ├── sucesso ──► ✓
        └── falha   ──► ✕
```

### Como verificar uma execução

1. Acesse o repositório no GitHub: https://github.com/carloskvasir/mesma-prateleira.
2. Clique na aba **Actions** no menu superior.
3. Selecione o workflow **CI — Integração Contínua** na barra lateral esquerda.
4. Clique na execução correspondente ao commit desejado para inspecionar o status (`✓` sucesso ou `✕` falha) e os logs detalhados de cada etapa.

## Evidências da análise de qualidade

O pipeline de Integração Contínua (`.github/workflows/ci.yml`) executa lint, testes unitários, geração de cobertura (`coverage/lcov.info`), análise estática no **SonarQube Cloud** (`SonarSource/sonarqube-scan-action`) e build de produção a cada push ou pull request na branch `main`.

### Pipeline

![Pipeline](docs/evidencias/pipeline.png)

### SonarQube

![SonarQube](docs/evidencias/sonarqube.png)

### Quality Gate

![Quality Gate](docs/evidencias/quality-gate.png)

## Estratégia de Branches, Pull Requests e Versionamento

O projeto adota **GitHub Flow** combinado com **Conventional Commits** e **Versionamento Semântico (SemVer)**, alinhado ao pipeline de Integração Contínua e Deploy Contínuo.

### Estratégia de Branches (GitHub Flow)

- **`main`:** branch principal sempre estável e pronta para produção. Todo `push` ou `merge` em `main` dispara automaticamente a validação completa (`ci.yml`) e o deploy no GitHub Pages (`deploy.yml`).
- **Branches de trabalho curtas:** novas evoluções são desenvolvidas em branches criadas a partir de `main`, seguindo prefixos semânticos:
  - `feat/<nome-da-funcionalidade>` — novas funcionalidades (ex.: `feat/copiar-resumo-e-fluxo-git`)
  - `fix/<nome-da-correcao>` — correções de bugs ou apontamentos de qualidade
  - `docs/<assunto>` — atualizações de documentação
  - `ci/<assunto>` ou `chore/<assunto>` — ajustes de pipeline, testes ou configuração

```text
main ─────────●───────────────────────────●─────────► (deploy contínuo + tag vX.Y.Z)
               \                         /
                ●───● (feat/...) ──► PR + CI ✓
```

### Fluxo de Pull Requests

1. Criar uma branch descritiva a partir de `main`.
2. Realizar commits atômicos e semânticos (*Conventional Commits*: `feat:`, `fix:`, `test:`, `docs:`, `ci:`, `refactor:`, `chore:`).
3. Abrir um **Pull Request (PR)** apontando para `main` descrevendo o contexto, as alterações e como validar.
4. Aguardar a aprovação automática do pipeline **CI — Integração Contínua** (ESLint, Vitest, cobertura `lcov.info`, SonarQube Cloud e build de produção).
5. Realizar o merge para `main` preservando o histórico do PR e remover a branch temporária.

### Versionamento (SemVer)

As versões estáveis do produto são marcadas com **Git Tags** anotadas seguindo [Semantic Versioning](https://semver.org/) (`vMAJOR.MINOR.PATCH`):

- **MAJOR (`v2.0.0`):** mudanças incompatíveis na estrutura ou experiência principal.
- **MINOR (`v1.1.0`):** novas funcionalidades compatíveis com a versão atual (ex.: botão de copiar resumo da comparação).
- **PATCH (`v1.0.1`):** correções de bugs e melhorias pontuais.

