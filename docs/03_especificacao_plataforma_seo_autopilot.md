# Especificação Técnica: Plataforma SaaS Multi-Site "SEO & GEO Autopilot" (Opção A)

## 1. Visão do Produto e Arquitetura Multi-Tenant (100% Código Próprio)

O **SEO & GEO Autopilot** é uma plataforma SaaS **100% em código próprio (self-hosted, sem lock-in em BaaS ou SaaS de filas)** projetada para manter qualquer site cadastrado (começando pelo **Guaciara Instituto de Fonoaudiologia** como Cliente #1) **indexado, atualizado e competindo continuamente pelo Top 1–5** no Google Orgânico, Google Maps, Bing e respostas de IAs (ChatGPT, Gemini, Perplexity e Copilot) — com **aprovação humana em 1 clique** antes da publicação.

### Arquitetura Geral da Plataforma

```mermaid
flowchart LR
    UI["Painel Next.js + API + Auth + WhatsApp 1-Clique"] <--> DB["PostgreSQL 16 (Drizzle) + Storage S3/MinIO + AES-256"]
    DB <--> ORCH["Worker Node.js: BullMQ + Redis (Crons e Filas)"]
    ORCH --> RADAR["Radar: GSC API + Bing API + PageSpeed + GEO LLMs"]
    ORCH --> BRAIN["Motor de Decisão + Redação IA + Guardrail Compliance"]
    BRAIN --> QUEUE["Fila de Aprovação (action_queue)"]
    QUEUE --> PUB["Publicadores: GitHub (Astro/Next) + WordPress + IndexNow + GBP API"]
    PUB --> DB
```

### Princípios Arquiteturais
1. **Isolamento Multi-Tenant Próprio:** Cada cliente/marca é um `site` isolado por `tenant_id` na camada de repositório/sessão (com suporte opcional a RLS no PostgreSQL), mantendo seu próprio `brand_voice`, `compliance_rules`, banco de fotos reais e credenciais OAuth criptografadas com AES-256-GCM.
2. **Adapter Pattern para Publicação:** A plataforma não depende de um único CMS — conecta via `GitHubPublisher` (Astro, Next.js estático) ou `WordPressPublisher` (REST API), disparando **IndexNow** automaticamente após confirmar HTTP 200 no ar.
3. **Human-in-the-Loop em 1 Clique:** O motor detecta oportunidades, redige, valida regras éticas e prepara tudo; o gestor/profissional aprova em segundos pelo Painel ou link assinado no WhatsApp.

---

## 2. Stack Tecnológica Fechada (100% Código Próprio)

| Camada | Tecnologia Escolhida | Função Técnica |
| :--- | :--- | :--- |
| **Frontend, API & Auth** | **Next.js (App Router, TypeScript)** + Tailwind CSS + shadcn/ui + **Auth.js / Better Auth** | Painel multi-site, autenticação própria com sessões no PostgreSQL, fila de aprovação, webhooks do WhatsApp e fluxos OAuth |
| **Banco de Dados & ORM** | **PostgreSQL 16 próprio** (Docker) + **Drizzle ORM** + criptografia **AES-256-GCM** | Persistência multi-tenant, migrations SQL versionadas no repositório e guarda criptografada de tokens OAuth |
| **Filas, Retries e Cron Jobs** | **Worker Node.js/TypeScript** com **BullMQ + Redis** | Executa jobs longos de IA, crons recorrentes por site (`repeat`), controle de concorrência, *rate limiting* e *exponential backoff* nativamente, sem SaaS externo |
| **Storage de Fotos Reais** | **S3-compatível** (**MinIO** no Docker ou **Cloudflare R2**) | Armazenamento do banco de fotos reais dos clientes (sem taxa de saída ou com controle total no servidor próprio) |
| **Deploy / Infraestrutura** | **Docker Compose** único (`web` + `worker` + `postgres` + `redis` + `minio`) | Roda em qualquer **VPS** (Hetzner, Contabo, DigitalOcean, Oracle ou via Coolify) com custo fixo baixo |
| **Roteamento de LLMs** | **Camada de abstração própria multi-modelo** (API Claude / Gemini / OpenAI) | Modelo forte para redação YMYL, *content refresh* e análise de queda; modelo leve/econômico para FAQs, triagem e rascunhos de respostas de avaliações |
| **Notificação e Aprovação 1 Clique** | Dashboard Web + **WhatsApp** (link assinado HMAC de uso único com expiração) | Permite `[Aprovar e Publicar]`, `[Editar]` ou `[Rejeitar]` direto do celular em 5 segundos |

---

## 3. Modelagem do Banco de Dados (PostgreSQL 16 + Drizzle ORM)

### Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    tenants ||--o{ sites : possui
    sites ||--o{ integrations : conecta
    sites ||--o{ tracked_urls : monitora
    sites ||--o{ keyword_snapshots : coleta
    sites ||--o{ geo_audit_runs : audita
    sites ||--o{ media_library : armazena
    sites ||--o{ gbp_reviews : recebe
    sites ||--o{ action_queue : enfileira
```

### DDL SQL Principal (Pronta para Migration Inicial)

```sql
-- 0. Usuários (autenticação própria via Auth.js / Better Auth)
create table users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  password_hash text,
  created_at timestamptz default now()
);

-- 1. Workspaces / Agências / Contas
create table tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_user_id uuid not null references users(id) on delete cascade,
  created_at timestamptz default now()
);

-- 2. Sites / Clientes gerenciados
create table sites (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id) on delete cascade,
  name text not null, -- Ex: "Guaciara Instituto de Fonoaudiologia"
  domain text not null, -- Ex: "guaciarainstituto.com.br"
  connector_type text not null check (connector_type in ('astro_github', 'nextjs_github', 'wordpress')),
  connector_config jsonb not null default '{}', -- { owner, repo, branch, content_path, wp_url }
  indexnow_key text,
  city text not null,
  state text not null,
  brand_voice text not null,
  compliance_rules jsonb not null default '{}', -- { forbidden_terms, required_footer, requires_human_review }
  cadence_limits jsonb not null default '{"articles_per_week": 2, "gbp_posts_per_week": 2, "gbp_photos_per_week": 2}',
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 3. Integrações OAuth / Chaves por site (tokens criptografados com AES-256-GCM na aplicação)
create table integrations (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  provider text not null check (provider in ('gsc', 'bing', 'gbp', 'github', 'wordpress', 'ga4')),
  encrypted_credentials text not null,
  external_account_id text, -- Ex: GBP accountId ou GSC property URI
  external_location_id text, -- Ex: GBP locationId
  status text not null default 'active',
  last_synced_at timestamptz,
  unique (site_id, provider)
);

-- 4. URLs monitoradas e status de indexação
create table tracked_urls (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  url text not null,
  page_type text not null check (page_type in ('pillar', 'service', 'blog', 'local', 'other')),
  google_verdict text, -- PASS | FAIL | NEUTRAL
  google_coverage_state text, -- "Submitted and indexed", etc.
  bing_indexed boolean,
  canonical_match boolean,
  lcp_ms integer,
  lastmod timestamptz,
  last_inspected_at timestamptz,
  unique (site_id, url)
);

-- 5. Snapshots diários de palavras-chave (GSC e Bing)
create table keyword_snapshots (
  id bigint generated always as identity primary key,
  site_id uuid not null references sites(id) on delete cascade,
  snapshot_date date not null,
  source text not null check (source in ('gsc', 'bing')),
  query text not null,
  page_url text not null,
  clicks integer not null default 0,
  impressions integer not null default 0,
  ctr numeric(6,4) not null default 0,
  position numeric(6,2) not null
);
create index idx_kw_site_date on keyword_snapshots (site_id, snapshot_date desc);

-- 6. Auditoria de visibilidade em IAs (GEO Tracker)
create table geo_audit_runs (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  run_date date not null,
  engine text not null check (engine in ('chatgpt', 'perplexity', 'gemini')),
  prompt text not null,
  brand_mentioned boolean not null default false,
  rank_position integer,
  cited_urls jsonb not null default '[]',
  competitors_cited jsonb not null default '[]',
  raw_excerpt text,
  created_at timestamptz default now()
);

-- 7. Banco de fotos reais (nunca usar imagens sintéticas de IA no Google Maps)
create table media_library (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  storage_path text not null,
  category text not null check (category in ('exterior', 'interior', 'team', 'service', 'equipment')),
  caption_hint text,
  tcle_verified boolean not null default false, -- Obrigatório em saúde se houver pessoas/bebês
  used_in_gbp_at timestamptz,
  used_in_blog_at timestamptz,
  created_at timestamptz default now()
);

-- 8. Avaliações capturadas do Google Business Profile
create table gbp_reviews (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  review_id text not null,
  author_name text,
  star_rating integer not null,
  comment text,
  ai_suggested_reply text,
  published_reply text,
  reply_status text not null default 'pending' check (reply_status in ('pending', 'approved', 'published', 'skipped')),
  review_created_at timestamptz,
  unique (site_id, review_id)
);

-- 9. Fila central de aprovação em 1 clique
create table action_queue (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references sites(id) on delete cascade,
  action_type text not null check (action_type in (
    'new_article', 'content_refresh', 'faq_update',
    'gbp_post', 'gbp_photo', 'gbp_review_reply', 'critical_alert'
  )),
  trigger_reason text not null, -- Ex: "Query 'teste da linguinha campinas' na pos 8 com 420 imp/mês"
  payload jsonb not null, -- Conteúdo gerado, slug, media_id, diff, etc.
  compliance_check jsonb not null default '{"passed": true, "notes": []}',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'executed', 'failed')),
  approval_token_hash text,
  approved_by uuid,
  executed_at timestamptz,
  error_log text,
  created_at timestamptz default now()
);
create index idx_queue_site_status on action_queue (site_id, status);
```

*(Aplicar isolamento multi-tenant obrigatório por `tenant_id` em todas as queries da camada de repositório/middleware da API — com opção de reforçar com RLS nativo do PostgreSQL.)*

---

## 4. Especificação dos Conectores e APIs Oficiais

### 1. Google Search Console API (`OAuth: webmasters.readonly`)
* **Coleta diária de performance:** `POST https://searchconsole.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query` agrupando por `["query", "page"]` (janela móvel de 7 e 28 dias).
* **Inspeção de indexação:** `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` (cota padrão de **2.000 inspeções/dia por propriedade**).
* **Otimização de cota:** inspecionar diariamente apenas (a) URLs publicadas/atualizadas nos últimos 14 dias, (b) páginas-pilar principais e (c) URLs que estavam `PASS` e caíram de cliques/impressões.

### 2. Bing Webmaster API + Protocolo IndexNow
* **Monitoramento Bing:** endpoints REST do **Bing Webmaster Tools API** (`GetUrlInfo`, `GetQueryStats`, `GetCrawlStats`) para validar indexação e consultas que alimentam o **Copilot** e apoiam o **ChatGPT Search**.
* **IndexNow Automático:** disparado exclusivamente **após** o publicador confirmar que a URL nova/editada respondeu `HTTP 200 OK` em produção:
  `POST https://api.indexnow.org/indexnow` enviando `{ host, key, keyLocation, urlList }`.

### 3. Google Business Profile (GBP) API (`OAuth: https://www.googleapis.com/auth/business.manage`)

> [!IMPORTANT]
> **Pré-requisitos Obrigatórios de Acesso à GBP API (Gargalo de Aprovação):**
> A API do Google Perfil da Empresa é restrita e não libera chamadas automaticamente. Antes de rodar a Fase 3 em produção:
> 1. Criar um projeto no **Google Cloud Console** e copiar o *Project Number*.
> 2. Ter pelo menos uma ficha do Google verificada e **ativa há 60+ dias**, com **site operacional válido** vinculado.
> 3. Enviar o formulário oficial de solicitação (**Application for Basic API Access**) usando o e-mail proprietário/gestor da ficha.
> 4. Verificar a cota no painel: **`0 QPM`** significa que o projeto **ainda não foi aprovado** (não peça aumento de cota antes da aprovação); **`300 QPM`** confirma que o acesso foi liberado. Não há sandbox oficial — usar parâmetros como `validateOnly` quando aplicável durante testes em fichas autorizadas.

* **Posts Locais (`localPosts`):**
  * Endpoint: `POST https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/localPosts`
  * Regras da API: **máximo de 1 foto por post** (payload com múltiplas fotos ou apenas vídeo direto nesse endpoint retorna `400 Bad Request`). CTAs suportados: `LEARN_MORE`, `BOOK`, `CALL`, `ORDER`, `SHOP`, `SIGN_UP`.
* **Upload de Fotos Reais (`Media`):**
  * Envia foto do Storage S3/MinIO (`media_library` onde `tcle_verified = true` e nunca repetida em menos de 90 dias) em JPEG/PNG, **mínimo 250 px** por lado e **< 5 MB**, obtendo `mediaId` para galeria ou post.
* **Avaliações (`Reviews`):**
  * Leitura periódica de novos reviews e publicação de resposta via `PUT/POST` no endpoint da avaliação após aprovação humana. *(Nota: a API permite editar/deletar apenas a resposta do proprietário — nunca exclui avaliações de clientes.)*
* **Resiliência:** Implementar fila com **exponential backoff + jitter** para tratar respostas `429 Too Many Requests` (`RESOURCE_EXHAUSTED`).

### 4. Publicadores de Conteúdo (Adapter Pattern)
* **`GitHubPublisher` (Sites em Astro / Next.js):**
  * Cria branch ou commit via GitHub REST API (`PUT /repos/{owner}/{repo}/contents/{path}`) adicionando/atualizando arquivos `.mdx` em `src/content/blog/`, atualizando `lastmod` e regenerando `/llms.txt` se for novo serviço.
  * Aguarda webhook/check de deploy da **Cloudflare Pages / Vercel** → valida `HTTP 200` na URL final → dispara **IndexNow**.
* **`WordPressPublisher` (Para clientes futuros em WordPress):**
  * Autentica via *Application Password* → `POST /wp-json/wp/v2/posts` + atualização de título/descrição SEO → dispara **IndexNow**.

### 5. PageSpeed Insights API & GEO Tracker (Monitor de IAs)
* **PageSpeed API:** roda 1x/semana nas páginas-pilar (`strategy=mobile`), gravando `lcp_ms` em `tracked_urls` e alertando se LCP ultrapassar `2500 ms`.
* **GEO Tracker (Audit de IAs):** cron semanal/mensal dispara os prompts-chave do cliente (ex.: *"melhor fonoaudióloga amamentação em Campinas"*) contra APIs com busca web habilitada (**ChatGPT Search, Perplexity e Gemini**), extraindo se o domínio/marca foi citado, em qual posição e quais concorrentes apareceram.

---

## 5. Motor de Decisão ("O Cérebro que Busca e Defende o Top 1–5")

Um job diário (`decision-engine`) analisa os dados de `keyword_snapshots`, `tracked_urls`, `gbp_reviews` e `geo_audit_runs` e cria itens na `action_queue` respeitando os limites de `cadence_limits`:

| Regra / Trigger | Condição Detectada nos Dados | Ação Gerada na `action_queue` |
| :--- | :--- | :--- |
| **1. Quick Win (Empurrão para Top 1–3)** | Query com `impressions >= 80/28d`, `position` entre `5.0` e `15.0` e sem página dedicada (ou CTR baixo) | Gera **`new_article`** ou **`faq_update`** na página ranqueada com bloco *answer-first* + `FAQPage` Schema |
| **2. Defesa de Top 1 (Content Decay)** | Página que estava no Top 1–3 caiu **≥ 2 posições** por 2 semanas ou perdeu **≥ 20% de CTR** | Gera **`content_refresh`**: injeta novas perguntas reais do GSC, atualiza `title`/meta description, reforça links internos e renova `<lastmod>` |
| **3. Alerta Crítico de Indexação** | `urlInspection` muda de `PASS` para `FAIL`, erro 404/5xx, `canonical_match = false` ou LCP > 3.500 ms | Gera **`critical_alert`** imediato no WhatsApp do gestor |
| **4. Pulso Semanal do GBP** | Mais de 5 dias sem post ou upload de foto no perfil | Puxa foto inédita (`tcle_verified = true`) da `media_library` e gera **`gbp_post`** + **`gbp_photo`** |
| **5. Review Zero Atraso** | Polling a cada 2h detecta nova avaliação sem resposta | Gera **`gbp_review_reply`** no tom do cliente (sem expor dados clínicos) e envia card de 1 clique |
| **6. Guardrail de Compliance Automático** | Executado antes de qualquer item virar `pending` para aprovação humana | Validador determinístico (regex de termos proibidos) + LLM auditor checam `compliance_rules` do cliente (ex.: CFFa exige `CRFa 2-6112-6`, proíbe preços, "avaliação gratuita" e promessa de cura) |

---

## 6. Travas Anti-Punição, Segurança e Custos Operacionais

### Travas de Segurança Obrigatórias
1. **Cadência natural travada em banco (`cadence_limits`):** por padrão, máximo de **2 artigos/semana** e **2 posts/fotos GBP/semana** por site (evita *Scaled Content Abuse*).
2. **Proibição de imagens geradas por IA no Google Maps:** `media_library` aceita apenas fotos reais enviadas pelo cliente (com flag `tcle_verified` obrigatória quando houver pacientes/bebês).
3. **Bloqueio de campos sensíveis do GBP:** a plataforma **nunca** altera nome comercial, endereço, telefone ou categoria principal via API — apenas posts, fotos e respostas a avaliações.
4. **Aprovação humana obrigatória em saúde/YMYL:** nenhuma página clínica vai ao ar sem confirmação de 1 clique.
5. **Segurança:** tokens OAuth criptografados em repouso (AES-256-GCM), validação HMAC nos links de aprovação do WhatsApp e isolamento estrito por `tenant_id` na camada de repositório/sessão (com RLS opcional no PostgreSQL).

### Custo Mensal Estimado para Operar a Plataforma 100% Própria (1 a 20+ Sites)

| Recurso | 1 a 3 Sites (Fase Inicial / Guaciara) | 10 a 20+ Sites (Escala Agência) |
| :--- | :--- | :--- |
| **VPS Docker (Web Next.js + Worker BullMQ + Postgres + Redis + MinIO)** | **R$ 40 a R$ 60/mês** (VPS 2–4 vCPU / 4–8 GB) | **R$ 60 a R$ 120/mês** (VPS 4–8 vCPU / 8–16 GB) |
| **SaaS de Banco, Auth ou Orquestração** | **R$ 0** (100% código próprio self-hosted) | **R$ 0** (100% código próprio self-hosted) |
| **APIs Google (GSC, GBP, PageSpeed), Bing e IndexNow** | **R$ 0** (gratuitas dentro das cotas) | **R$ 0** |
| **APIs de LLM (redação + auditoria + GEO Tracker)** | ~R$ 30–80/mês | ~R$ 250–600/mês |
| **Total Estimado** | **~R$ 70 a R$ 140 / mês** | **~R$ 310 a R$ 720 / mês** |

---

## 7. Roadmap de Desenvolvimento do MVP (8 Semanas — Guaciara como Cliente #1)

| Sprint | Entregas Técnicas |
| :--- | :--- |
| **Sprint 1 (Semanas 1–2): Base Multi-Tenant + Radar** | Setup **Next.js + Worker BullMQ/Redis + PostgreSQL 16 (Drizzle) + MinIO + Docker Compose**; Auth próprio; cadastro do Guaciara Instituto como Cliente #1; conectores **GSC API + Bing Webmaster API + PageSpeed API** + alertas de desindexação/queda no WhatsApp. |
| **Sprint 2 (Semanas 3–4): Cérebro + Fábrica + Aprovação 1 Clique** | Motor de regras (*Quick Win* + *Content Decay*); gerador de artigos/refresh com Guardrail CFFa; link de aprovação 1 clique no WhatsApp; **`GitHubPublisher`** (Astro) + disparo automático de **IndexNow**. |
| **Sprint 3 (Semanas 5–6): Google Meu Negócio Automático** | Fluxo OAuth da **GBP API** (após aprovação Google Cloud); upload semanal da `media_library`; gerador de `localPosts`; polling e resposta em 1 clique para avaliações. |
| **Sprint 4 (Semanas 7–8): GEO Tracker + Multi-CMS** | Auditoria semanal automática no ChatGPT Search, Perplexity e Gemini gravando em `geo_audit_runs`; painel comparativo de concorrentes; **`WordPressPublisher`** para aceitar outros clientes fora de Astro/Next.js. |

---

## 8. Estrutura de Pastas do Repositório da Plataforma

```text
seo-geo-autopilot/
├── docker-compose.yml                     # web (Next.js) + worker (BullMQ) + postgres + redis + minio
├── Dockerfile                             # Build multi-stage (Next.js standalone + Worker TS)
├── drizzle.config.ts
├── src/
│   ├── db/
│   │   ├── index.ts                       # Pool PostgreSQL 16 + Drizzle client
│   │   ├── schema.ts                      # Tabelas multi-tenant em TypeScript
│   │   └── migrations/
│   │       └── 0001_init_multi_tenant.sql
│   ├── app/                               # Next.js App Router (Dashboard, Auth, Sites, Fila, Mídia, APIs)
│   │   ├── (dashboard)/sites/[id]/
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       ├── approve/[token]/route.ts   # Webhook de aprovação em 1 clique via WhatsApp
│   │       └── oauth/[provider]/route.ts  # Callback OAuth (Google GSC/GBP, Bing, GitHub)
│   ├── lib/
│   │   ├── connectors/
│   │   │   ├── gsc.ts                     # searchAnalytics + urlInspection
│   │   │   ├── bing.ts                    # Bing Webmaster API + IndexNow
│   │   │   ├── gbp.ts                     # localPosts, Media e Reviews com backoff
│   │   │   ├── pagespeed.ts               # Core Web Vitals monitor
│   │   │   ├── geo-tracker.ts             # Prompts em ChatGPT / Perplexity / Gemini
│   │   │   └── publishers/
│   │   │       ├── github.ts              # Adapter Astro / Next.js (commit + llms.txt)
│   │   │       └── wordpress.ts           # Adapter WordPress REST API
│   │   ├── ai/
│   │   │   ├── writer.ts                  # Geração de artigos, refresh e posts GBP
│   │   │   └── compliance.ts              # Guardrail ético (CFFa/CFM/regras por site)
│   │   ├── storage.ts                     # Cliente S3-compatível (MinIO / Cloudflare R2)
│   │   └── crypto.ts                      # Criptografia AES-256-GCM e assinatura HMAC
│   └── worker/                            # Processo Node.js separado rodando BullMQ + Redis
│       ├── index.ts                       # Bootstrap dos workers e agendamento cron
│       └── queues/
│           ├── daily-radar.ts             # Coleta GSC/Bing + regras Quick Win / Decay
│           ├── review-watcher.ts          # Polling de avaliações GBP a cada 2h
│           └── weekly-pulse.ts            # Fotos/posts GBP + PageSpeed + GEO Tracker
└── package.json
```
