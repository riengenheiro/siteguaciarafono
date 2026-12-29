# Guaciara Fonoaudióloga — Site Oficial (Astro + Tailwind)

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

1. Publicar em `https://amamentacao.doutoraescola.com.br/`.
2. Na Cloudflare, **não** ativar bloqueio de bots de IA nem Bot Fight Mode agressivo.
3. Confirmar que a caixa `guaciara@doutoraescola.com.br`, exibida no site, é lida.
4. Cadastrar o site no Google Search Console e no Bing Webmaster Tools. Enviar `https://amamentacao.doutoraescola.com.br/sitemap-index.xml`.
5. No Search Console, pedir indexação das páginas-pilar: home, sobre, fonoaudióloga em amamentação, consultora de amamentação, teste da linguinha, pós-frenotomia, pré-natal, guia de gestantes, contato e FAQ.
6. Depois do deploy, avisar o Bing:

```bash
INDEXNOW_HOST=amamentacao.doutoraescola.com.br npm run indexnow
```

7. Colocar o site `https://amamentacao.doutoraescola.com.br/` no campo Website da ficha atual do Google Maps, sem criar ficha nova. Não alterar endereço, CEP, horário nem nome da ficha agora: a mudança de consultório vem em breve e esses campos entram numa atualização única no dia da troca.
8. Preencher `ga4Id` e `clarityId` em `src/data/site.ts` quando as contas existirem. Sem esses IDs, o site continua indexável; só a medição fica desligada.
9. Não atualizar endereço, CEP nem telefone na Doctoralia, Bing Places, Apple Business Connect, Foursquare ou Waze agora. A Doctoralia continua fora do `sameAs` até o endereço coincidir, depois da mudança.
10. Não usar o canal Doutora Escola como perfil da fonoaudióloga de amamentação.
11. No domínio canônico, baixar o cache de `/robots.txt` para perto de 60 segundos. O `pages.dev` já entrega `max-age=60`; o host publicado ainda pode sair com 4 horas por regra de cache da Cloudflare.
12. No Instagram `@fono.campinas` e no Facebook, colocar o site novo.

## Dados que ainda dependem de confirmação humana

- Contagem e nota das avaliações do Google no dia da publicação
- IDs de GA4 e Clarity
- Existência real da caixa `contato@`
- Fotos reais autorizadas, quando forem publicadas
