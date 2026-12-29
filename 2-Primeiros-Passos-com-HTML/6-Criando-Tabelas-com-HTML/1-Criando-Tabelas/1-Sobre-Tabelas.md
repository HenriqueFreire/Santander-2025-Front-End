# Sobre Tabelas

Uma tabela é a forma de apresentar **dados tabulares** organizados em **linhas** (horizontais), **colunas** (verticais) e **células** (o cruzamento entre linha e coluna) — similar a uma planilha do Excel.

## Quando usar tabelas

- Use `<table>` **apenas para dados tabulares** (ex.: preços, horários, catálogo de produtos, comparações vindas de banco de dados ou API).
- Com **CSS** e **JavaScript**, é possível estilizar (ex.: linhas "zebradas", cabeçalho colorido) e adicionar interatividade.

## Por que **não** usar tabelas para layout do site

Até o início dos anos 2000 era comum montar o esqueleto inteiro de um site (cabeçalho, menu lateral, conteúdo e rodapé) com tabelas. Essa prática foi abandonada por três motivos principais:

1. **Semântica (e SEO):** tudo vira célula de tabela; robôs de busca (*web scraping* / SEO) não conseguem distinguir o que é cabeçalho, navegação, conteúdo principal ou rodapé.
2. **Tamanho do arquivo:** tabelas de layout geram muito HTML extra em comparação a `<div>` e tags semânticas, deixando a página mais pesada e lenta para carregar.
3. **Acessibilidade:** leitores de tela esperam que tabelas contenham dados tabulares e podem se perder ao narrar um layout inteiro feito com `<table>`.
