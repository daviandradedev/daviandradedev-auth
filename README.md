# daviandrade.dev Auth

Central Better Auth identity hub powering single sign-on across `daviandrade.dev` apps (Seriesaholic, Work Schedule, Riteflow, Asebili, and the portfolio).

Live hub: [auth.daviandrade.dev](https://auth.daviandrade.dev)

---

## English

### What it does

- One email/password account shared across all `daviandrade.dev` apps (email is the stable user id)
- Cross-subdomain cookie sessions in production and one-time-token handoff for local development
- Account dashboard, profile updates, password changes, and password recovery via Resend
- App launcher for all connected products
- Bilingual PT/EN interface, light/dark themes, and automated WCAG 2.2 AA checks

Email verification is optional for sign-in so new reviewers can try apps immediately.

### Key design choices

- **Central hub, zero passwords in consumer apps:** Consumer apps bootstrap from this hub and renew 30-day sessions from the client.
- **Explicit trusted origins:** Only localhost ports and `*.daviandrade.dev` (plus apex) are allowed for session handoff.
- **Single integration contract:** See [CONSUMING.md](./CONSUMING.md) for bootstrap, handoff, and cookie domain rules.
- **Shared design system:** Consumes [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), authored by Davi Andrade, for shared UI primitives, theming, and WCAG 2.2 AA accessibility.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Better Auth · Drizzle ORM · Neon PostgreSQL · Resend · Vitest · Playwright + `axe-core`

### Run locally

```bash
git clone https://github.com/daviandradedev/daviandradedev-auth.git
cd daviandradedev-auth
cp .env.example .env
pnpm install
pnpm db:push
pnpm dev
```

Open [http://localhost:3100](http://localhost:3100).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start dev server on port 3100 |
| `pnpm test` | Run unit tests |
| `pnpm typecheck` / `pnpm lint` | Run TypeScript and ESLint checks |
| `pnpm db:push` / `pnpm db:migrate` | Sync schema or apply migrations |
| `pnpm test:a11y` | Run Playwright + `axe-core` checks |
| `pnpm build` | Production build |

---

## Português

### O que faz

- Uma conta única de e-mail/senha para todos os apps `daviandrade.dev` (o e-mail é o identificador estável)
- Sessão compartilhada entre subdomínios em produção e troca por token único no ambiente local
- Painel da conta, edição de perfil, troca e recuperação de senha via Resend
- Atalho direto para todos os produtos conectados
- Interface bilíngue PT/EN, tema claro/escuro e checagens automatizadas WCAG 2.2 AA

A verificação de e-mail não bloqueia o login, facilitando testar qualquer app na hora.

### Principais decisões

- **Hub central, zero senha nos apps consumidores:** Os apps apenas iniciam e renovam a sessão de 30 dias pelo hub.
- **Origens confiáveis explícitas:** Somente portas locais e `*.daviandrade.dev` são autorizadas no handoff.
- **Contrato único de integração:** Veja [CONSUMING.md](./CONSUMING.md) para regras de bootstrap e domínio de cookies.
- **Design system compartilhado:** Consome [`@daviandrade/ui`](https://www.npmjs.com/package/@daviandrade/ui) ([GitHub](https://github.com/daviandradedev/daviandrade-ui) · [Storybook](https://ui.daviandrade.dev)), criado por Davi Andrade, para componentes compartilhados, temas e acessibilidade WCAG 2.2 AA.

### Stack

Next.js 16 · React 19 · TypeScript · `@daviandrade/ui` · Better Auth · Drizzle ORM · Neon PostgreSQL · Resend · Vitest · Playwright + `axe-core`

### Rodar localmente

```bash
git clone https://github.com/daviandradedev/daviandradedev-auth.git
cd daviandradedev-auth
cp .env.example .env
pnpm install
pnpm db:push
pnpm dev
```

Abra [http://localhost:3100](http://localhost:3100).

### Scripts

| Comando | Descrição |
| --- | --- |
| `pnpm dev` | Sobe o servidor local na porta 3100 |
| `pnpm test` | Roda testes unitários |
| `pnpm typecheck` / `pnpm lint` | Verifica TypeScript e ESLint |
| `pnpm db:push` / `pnpm db:migrate` | Sincroniza o schema ou aplica migrations |
| `pnpm test:a11y` | Roda testes Playwright + `axe-core` |
| `pnpm build` | Gera o build de produção |
