# Web Scraping

**Web Scraping** é a prática de usar uma aplicação (robô) para acessar páginas web, ler o HTML, **extrair dados** relevantes e armazená-los em outra base (planilha, arquivo texto, banco de dados relacional ou NoSQL).

## Crawlers e Spiders

- **Crawlers** (rastreadores / *spiders*) navegam seguindo links de página em página, criando uma rede de indexação.
- O exemplo mais conhecido é o **Googlebot**, que indexa sites para o buscador do Google (e permite acompanhamento via **Google Search Console**).
- Um uso comum de *web scraping* no dia a dia são **sites comparadores de preços**, que monitoram lojas automaticamente.

## Relação com HTML semântico e SEO

- Robôs não leem o site visualmente como humanos — eles leem o **HTML**.
- Se tudo for feito com `<div>`, o indexador tem dificuldade para distinguir o que é título (`<h1>`–`<h6>`), navegação (`<nav>`), conteúdo principal (`<main>`) ou link relevante.
- HTML bem estruturado e semântico melhora a indexação e apoia estratégias de **SEO** (*Search Engine Optimization*).

## Aspectos éticos e legais

- *Web scraping* não é ilegal por si só quando acessa **dados públicos** sem invadir áreas restritas.
- Deve ser utilizado de forma **ética** e responsável (respeitando privacidade/LGPD, termos de uso e limites de requisição), tendo como maior exemplo de uso ético os próprios motores de busca.
- Na aula foi citado o caso judicial **hiQ vs. LinkedIn** (EUA), que trouxe debates sobre coleta de dados públicos na web.
