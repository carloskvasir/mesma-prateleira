# Mesma Prateleira

[![CI — Integração Contínua](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/ci.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/ci.yml)
[![Security](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/security.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/security.yml)
[![Deploy GitHub Pages](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/deploy.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/deploy.yml)
[![Monitoramento](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/monitor.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/monitor.yml)
[![Docker GHCR](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/docker.yml/badge.svg)](https://github.com/carloskvasir/mesma-prateleira/actions/workflows/docker.yml)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=carloskvasir_mesma-prateleira&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=carloskvasir_mesma-prateleira)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=carloskvasir_mesma-prateleira&metric=coverage)](https://sonarcloud.io/summary/new_code?id=carloskvasir_mesma-prateleira)

Aplicação Web (**SPA**) leve, estática e responsiva para comparar preços de produtos de diferentes pesos, volumes ou quantidades na mesma base (**R$/kg**, **R$/L** ou **R$/un**), desenvolvida na disciplina **IC18SW — Integração Contínua** (UTFPR – Câmpus Dois Vizinhos).

- **Autor:** Carlos Kvasir
- **LinkedIn:** [linkedin.com/in/carloskvasir](https://www.linkedin.com/in/carloskvasir)
- **GitHub:** [@carloskvasir](https://github.com/carloskvasir)
- **Contato:** gpg@kvasir.dev
- **Repositório:** https://github.com/carloskvasir/mesma-prateleira
- **Aplicação publicada (GitHub Pages):** https://carloskvasir.github.io/mesma-prateleira/

![Preview da aplicação Mesma Prateleira](docs/evidencias/preview.png)

---

## 1. Sobre o projeto

O **Mesma Prateleira** é um comparador de preço por unidade projetado para uso rápido com uma mão só no corredor do supermercado. Em vez de exigir cálculos mentais com pesos quebrados ou embalagens de tamanhos diferentes, o aplicativo equaliza automaticamente todas as opções para `1 kg`, `1 L` ou `1 unidade`, destacando em tempo real qual item entrega o menor custo efetivo e o percentual de economia em relação às alternativas.

Ao redor da aplicação foi construído um processo completo de **CI/CD**, integrando versionamento semântico, Pull Requests, testes unitários/integração e E2E, análise estática com SonarQube Cloud, segurança de dependências/SAST/secrets, build e deploy automatizados no GitHub Pages, monitoramento agendado e containerização Docker publicada no GHCR.

---

## 2. Serviço proposto

### Problema que o serviço pretende resolver

Nas gôndolas de supermercado, consumidores enfrentam distorções de preço e **reduflação** (*shrinkflation*): embalagens reduzidas (por exemplo, de `500 g` para `400 g` ou de `1 L` para `900 ml`) que aparentam estar mais baratas na etiqueta, mas custam mais caro por quilo ou litro. O **Mesma Prateleira** elimina essa fricção oferecendo comparação instantânea e à prova de erros entre grandezas (`g` vs `kg`, `ml` vs `L`, `un`).

### Público-alvo

- **Consumidores em geral** que desejam economizar em compras recorrentes de supermercado, farmácia e atacarejo.
- **Famílias e estudantes universitários** com orçamento controlado comparando marcas, tamanhos econômicos e fardos promocionais.
- **Pequenos comerciantes e compradores de insumos** que validam custo-benefício entre embalagens e fornecedores.

### Possibilidades de monetização

- **Ofertas patrocinadas equalizadas:** espaços discretos e claramente identificados (demonstrados no componente `AdSlotMock`) onde mercados locais podem divulgar ofertas já apresentadas com preço por `kg`, `L` ou `un`.
- **Links de afiliados:** redirecionamento opcional para compras online em parceiros com menor preço unitário.
- **Recursos Pro (futuro):** listas de compras sincronizadas, histórico de variação de preços por mercado e leitura de etiquetas via câmera (OCR).

---

## 3. Funcionalidades

- **Comparador em tempo real (`/`):**
  - Inicia com dois cards prontos para digitação mobile (`inputMode="decimal"`, suporte a vírgula e ponto).
  - Adição e remoção dinâmica de produtos (`+ Adicionar produto`).
  - Equalização automática de **Massa** (`g`/`kg` → `R$/kg`), **Volume** (`ml`/`L` → `R$/L`) e **Unidade** (`un` → `R$/un`).
  - Detecção de unidades incompatíveis (ex.: massa com volume) com botão de ajuste em um clique.
  - Banner de destaque do vencedor, ranking ordenado, cálculo de economia percentual e botão **Copiar resumo** para compartilhamento rápido.
  - Botão **Carregar exemplo** com cenários reais (`src/data/presets.json`).
- **Histórico local (`/historico`):**
  - Persistência 100% client-side em `localStorage`, permitindo reabrir comparações salvas no comparador ou excluir registros.
- **Página Sobre (`/sobre`):**
  - Explicação visual do problema da reduflação, guia de uso e demonstração transparente do espaço de monetização (`AdSlotMock`).

---

## 4. Tecnologias utilizadas

- **Frontend:** React 19, TypeScript (tipagem estrita), Vite 8, Tailwind CSS v4, React Router v7, Lucide React.
- **Testes:** Vitest, `@vitest/coverage-v8`, React Testing Library, `jsdom` e Playwright (E2E).
- **Qualidade e Segurança:** ESLint, SonarQube Cloud, GitHub CodeQL (SAST), Gitleaks (secret scanning), `npm audit` e Dependabot.
- **CI/CD, Hospedagem e Containerização:** GitHub Actions, GitHub Pages, Docker (multi-stage com Nginx unprivileged) e GitHub Container Registry (GHCR).

---

## 5. Arquitetura da aplicação

A aplicação é 100% client-side (sem necessidade de backend), organizada por responsabilidades:

```text
mesma-prateleira/
├── .github/
│   ├── dependabot.yml           # Atualizações semanais de npm e GitHub Actions
│   └── workflows/
│       ├── ci.yml               # CI: lint, testes, cobertura, SonarQube e build
│       ├── security.yml         # Segurança: npm audit, Gitleaks e CodeQL
│       ├── deploy.yml           # CD: validação + build + deploy GitHub Pages
│       ├── monitor.yml          # Observabilidade: health check agendado + issue
│       └── docker.yml           # Bônus: build multi-stage e push para GHCR
├── docs/evidencias/             # Capturas de tela das execuções e dashboard
├── e2e/                         # Testes ponta a ponta com Playwright
├── public/
│   ├── _redirects               # Fallback SPA para Cloudflare Pages
│   └── favicon.svg
├── src/
│   ├── components/              # Navbar, ProductCard, ResultSummary, AdSlotMock
│   ├── data/presets.json        # Exemplos pré-prontos de supermercado
│   ├── pages/                   # ComparadorPage, HistoricoPage, SobrePage
│   ├── types/product.ts         # Tipagem estrita do domínio
│   └── utils/                   # equalizer.ts (lógica pura), storage.ts e testes
├── Dockerfile                   # Build multi-stage (Node 24 -> Nginx unprivileged)
├── nginx.conf                   # Configuração SPA (try_files) e gzip
└── sonar-project.properties     # Integração com SonarQube Cloud + lcov.info
```

---

## 6. Estratégia de branches e versionamento

O projeto adota **GitHub Flow** combinado com **Conventional Commits** e **Versionamento Semântico (SemVer)**:

- **`main`:** branch principal sempre estável e pronta para produção. Todo `push` ou `merge` dispara CI, segurança, deploy no GitHub Pages e publicação da imagem Docker.
- **Branches de trabalho curtas:** criadas a partir de `main` com prefixos semânticos (`feat/...`, `fix/...`, `docs/...`, `ci/...`).
- **Pull Requests (PRs):** toda evolução relevante passa por PR validado automaticamente pelo GitHub Actions (`CI — Integração Contínua`, `Security`, `CodeQL`, `SonarCloud Code Analysis` e `Docker`) antes do merge.
- **Versionamento Semântico (Git Tags + Releases):** entregas estáveis são marcadas com tags anotadas (`v1.0.0`, `v1.1.0`, `v1.2.0`), seguindo `vMAJOR.MINOR.PATCH`.

```text
main ─────────●───────────────────────────●─────────► (deploy contínuo + tag vX.Y.Z)
               \                         /
                ●───● (feat/...) ──► PR + CI/Security ✓
```

---

## 7. Pipeline CI/CD

O processo automatizado é orquestrado pelo **GitHub Actions** com separação clara de responsabilidades:

```text
Commit / Pull Request (main)
        │
        ├──► ci.yml       → Checkout → npm ci → Lint → Testes → Cobertura → SonarQube (Quality Gate) → Build
        ├──► security.yml → npm audit (high/critical) + Gitleaks (secrets) + CodeQL (SAST)
        ├──► docker.yml   → Build multi-stage Docker (+ push no GHCR em main/tags)
        └──► deploy.yml   → Testes + Lint + Audit → Build (dist/ + 404.html) → Deploy GitHub Pages
                                                                                      │
        monitor.yml (cron 6/6h) ◄─────────────────────────────────────────────────────┘
        └──► Health Check HTTP 200 + conteúdo esperado → Sucesso ✓ / Issue automática ✕
```

### Como verificar uma execução

1. Acesse a aba **Actions** em https://github.com/carloskvasir/mesma-prateleira/actions.
2. Selecione qualquer workflow (`CI — Integração Contínua`, `Security`, `CI & Deploy GitHub Pages`, `Monitoramento` ou `Docker`).
3. Clique na execução desejada para inspecionar os logs, artefatos e o resumo (`Summary`).

---

## 8. Testes automatizados

- **Testes unitários e de integração (`Vitest` + `React Testing Library`):**
  - `src/utils/equalizer.test.ts`: valida conversões `g`/`kg`, `ml`/`L`, `un`, incompatibilidade entre grandezas, divisão por zero, negativos, empates e formatação `BRL`.
  - `src/utils/storage.test.ts`: valida persistência, exclusão, limpeza e tratamento de JSON corrompido no `localStorage`.
  - `src/App.test.tsx`: valida todos os fluxos de interface (comparação, empate, alinhamento de unidades, presets, cópia de resumo, histórico e página Sobre).
  - Cobertura atual: **95,0% no SonarQube Cloud** (**99,5% de linhas** no relatório local `v8`).
- **Testes E2E (`Playwright`):**
  - `e2e/mesma-prateleira.spec.ts`: executa 4 jornadas reais no navegador Chromium (`npm run test:e2e` ou `npm run test:e2e:headed`).

---

## 9. Qualidade de código

- **ESLint + TypeScript strict (`tsc -b`):** bloqueiam código não utilizado, tipos inseguros e violações de boas práticas React Hooks.
- **SonarQube Cloud:** integrado ao `ci.yml` via `SonarSource/sonarqube-scan-action@v8.5.1`, consumindo o relatório `coverage/lcov.info` e com `sonar.qualitygate.wait=true` em `sonar-project.properties` para interromper o pipeline caso o Quality Gate falhe.
- Resultado atual: **Quality Gate Passed**, **0 bugs (A)**, **0 vulnerabilities (A)**, **0 code smells (A)** e **0,0% duplications**.

---

## 10. Segurança

O pipeline aplica múltiplas camadas de segurança sem credenciais no código-fonte:

| Camada | Ferramenta | Função no projeto |
|---|---|---|
| Análise de dependências | `npm audit --audit-level=high` | Bloqueia o pipeline e o deploy diante de vulnerabilidades críticas ou altas |
| Atualização contínua | **GitHub Dependabot** (`.github/dependabot.yml`) | Abre PRs semanais para atualizar dependências `npm` e `github-actions` |
| Secret scanning | **Gitleaks CLI** (`.github/workflows/security.yml`) | Varre o histórico Git para garantir ausência de chaves ou tokens expostos |
| SAST | **GitHub CodeQL** + **SonarQube Cloud** | Analisa estaticamente o código TypeScript/JavaScript em busca de falhas de segurança |
| Gestão de segredos | **GitHub Actions Secrets** | O `SONAR_TOKEN` é injetado exclusivamente via `${{ secrets.SONAR_TOKEN }}`, nunca versionado |

---

## 11. Build e artefatos

- **Como o build é realizado:** o comando `npm run build` executa primeiro a verificação de tipos (`tsc -b`) e em seguida o empacotamento otimizado via `vite build`.
- **Arquivos do artefato (`dist/`):**
  - `dist/index.html` (ponto de entrada da SPA com paths resolvidos via `VITE_BASE_PATH`)
  - `dist/404.html` (cópia de `index.html` gerada no pipeline para fallback de rotas SPA no GitHub Pages)
  - `dist/assets/*.js` e `dist/assets/*.css` (bundles minificados com hash para cache imutável)
  - `dist/favicon.svg` e `dist/_redirects`
- **Etapa de produção e uso na publicação:** o artefato `dist/` é gerado na etapa `Build de produção (GitHub Pages)` do workflow `deploy.yml`, empacotado pela action `actions/upload-pages-artifact@v3` e implantado pela etapa seguinte (`deploy`) com `actions/deploy-pages@v4`.

---

## 12. Deploy

### Deploy automatizado (Produção)

A aplicação é publicada automaticamente no **GitHub Pages** a cada atualização em `main`, disponível em:
**https://carloskvasir.github.io/mesma-prateleira/**

### Como executar o projeto localmente

```bash
# 1. Clone o repositório
git clone https://github.com/carloskvasir/mesma-prateleira.git
cd mesma-prateleira

# 2. Instale as dependências
npm install

# 3. Execute em modo de desenvolvimento
npm run dev
```

Outros comandos úteis:

```bash
npm test                 # Testes unitários e de integração (Vitest)
npm run test:coverage    # Testes com relatório de cobertura + coverage/lcov.info
npm run test:e2e         # Testes E2E com Playwright (headless)
npm run test:e2e:headed  # Testes E2E com navegador aberto
npm run lint             # Verificação ESLint
npm run build            # Build de produção em dist/
```

---

## 13. Monitoramento e observabilidade

O monitoramento pós-deploy é executado pelo workflow [`.github/workflows/monitor.yml`](.github/workflows/monitor.yml), separando claramente as responsabilidades:

- **CI/CD:** valida e entrega novas versões do código.
- **Monitoramento:** verifica continuamente se a versão já publicada continua disponível e íntegra.

Funcionamento do workflow `monitor.yml`:

- **Gatilhos:** execução agendada a cada 6 horas (`cron: '0 */6 * * *'`) e disparo manual (`workflow_dispatch`).
- **Health Check:** acessa `https://carloskvasir.github.io/mesma-prateleira/` com até **3 retentativas**, valida **HTTP 200**, verifica a presença do conteúdo esperado (`<title>Mesma Prateleira</title>`) e registra tempo de resposta e status no `GITHUB_STEP_SUMMARY`.
- **Alerta automatizado:** em caso de falha persistente, abre automaticamente uma **GitHub Issue** de indisponibilidade (evitando duplicação caso já exista uma aberta).

---

## 14. Docker (opcional)

Como requisito bônus, o projeto conta com containerização completa:

- **`Dockerfile` multi-stage:** compila a SPA em `node:24-alpine` e serve apenas os arquivos estáticos em `nginxinc/nginx-unprivileged:1.27-alpine` (container não-root na porta `8080`, com `HEALTHCHECK` integrado e fallback SPA em `nginx.conf`).
- **Automação e Registry:** o workflow [`.github/workflows/docker.yml`](.github/workflows/docker.yml) valida o build em Pull Requests e publica a imagem automaticamente no **GitHub Container Registry (GHCR)**:

```bash
# Executar diretamente a imagem publicada no GHCR
docker run --rm -p 8080:8080 ghcr.io/carloskvasir/mesma-prateleira:latest

# Ou construir localmente
docker build -t mesma-prateleira .
docker run --rm -p 8080:8080 mesma-prateleira
```

Acesse em `http://localhost:8080`.

---

## 15. Evidências

### Pipeline de Integração Contínua

![Pipeline](docs/evidencias/pipeline.png)

### Segurança (npm audit, Gitleaks e CodeQL)

![Segurança](docs/evidencias/seguranca.png)

### SonarQube Cloud

![SonarQube](docs/evidencias/sonarqube.png)

### Quality Gate

![Quality Gate](docs/evidencias/quality-gate.png)

### Monitoramento da Aplicação Publicada

![Monitoramento](docs/evidencias/monitoramento.png)
