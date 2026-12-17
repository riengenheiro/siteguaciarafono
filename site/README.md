# Guaciara Instituto de Fonoaudiologia — Site Oficial (Astro + Tailwind)

Site estático para SEO local, Bing/IndexNow e leitura por buscadores e IAs.

## Como rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

O build gera `dist/`, o `llms-full.txt` e roda a auditoria de SEO. Se a auditoria encontrar title, description, canonical, schema, sitemap ou link quebrado, o build falha.

## O que já está pronto para indexar

- HTML estático, canonical com barra final, `hreflang` pt-BR e `x-default`
- `robots.txt` liberando Google, Bing, Apple e os crawlers de IA
- `sitemap-index.xml` com `lastmod`, sem a página 404
- `llms.txt` e `llms-full.txt`
- JSON-LD com `MedicalBusiness`, `Person`, `WebPage`, `BreadcrumbList`, `FAQPage`, `Service` e `Article`
- RSS em `/rss.xml` e mapa HTML em `/mapa-do-site/`
- Arquivo de verificação do IndexNow em `public/c83aca930c7414b8c755811a36deef8b.txt`
- Redirect 301 de `www` para o domínio canônico e de URL sem barra final, na Cloudflare Pages

## Publicação automática

O workflow `.github/workflows/deploy.yml` gera o site a cada push na branch `main`. O deploy na Cloudflare Pages e o aviso ao IndexNow só rodam depois que estes segredos existem no repositório:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

O projeto na Cloudflare se chama `guaciara-instituto`. Na Cloudflare, não ative bloqueio de bots de IA nem Bot Fight Mode agressivo. Se a publicação for feita pela integração Git da Cloudflare, a raiz do build é a pasta `site`, o comando é `npm run build` e a saída é `dist`.

## Checklist no dia da publicação

1. Publicar em `https://guaciarainstituto.com.br/` e redirecionar `www` para esse domínio.
2. Na Cloudflare, **não** ativar bloqueio de bots de IA nem Bot Fight Mode agressivo.
3. Criar o e-mail `contato@guaciarainstituto.com.br` antes de divulgar o site.
4. Cadastrar o site no Google Search Console e no Bing Webmaster Tools. Enviar `https://guaciarainstituto.com.br/sitemap-index.xml`.
5. No Search Console, pedir indexação das páginas-pilar: home, sobre, fonoaudióloga em amamentação, consultoria, teste da linguinha, pós-frenotomia, pré-natal, guia de gestantes, contato e FAQ.
6. Depois do deploy, avisar o Bing:

```bash
INDEXNOW_HOST=guaciarainstituto.com.br npm run indexnow
```

7. Colocar o site novo no campo Website da ficha atual do Google Maps, sem criar ficha nova.
8. Preencher `ga4Id` e `clarityId` em `src/data/site.ts` quando as contas existirem. Sem esses IDs, o site continua indexável; só a medição fica desligada.
9. Atualizar Doctoralia, Bing Places, Apple Business Connect, Foursquare e Waze com o mesmo nome, endereço, telefone e site. O perfil atual da Doctoralia ainda mostra outro endereço e não deve ser ligado no `sameAs` até essa correção.
10. Não usar o canal Doutora Escola como perfil do Instituto de amamentação.

## Dados que ainda dependem de confirmação humana

- Contagem e nota das avaliações do Google no dia da publicação
- IDs de GA4 e Clarity
- Existência real da caixa `contato@`
- Fotos reais autorizadas, quando forem publicadas
