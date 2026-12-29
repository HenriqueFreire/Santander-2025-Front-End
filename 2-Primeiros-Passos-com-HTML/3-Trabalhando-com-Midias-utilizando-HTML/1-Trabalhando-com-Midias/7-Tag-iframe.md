# Tag iframe

Reforço prático da tag `<iframe>` aplicada a **mídias e serviços externos** no dia a dia, especialmente **YouTube** e **Google Maps**.

## Exemplo prático

Veja o arquivo executável em [`7-tag-iframe.html`](./7-tag-iframe.html).

## Como incorporar conteúdos prontos

- **YouTube** (*Compartilhar → Incorporar*): gera o `<iframe>` pronto com opções como **mostrar/ocultar controles do player** e **iniciar em um minuto/segundo específico**. Cada reprodução conta como visualização no YouTube.
- **Google Maps** (*Compartilhar → Incorporar um mapa*): permite escolher o tamanho (pequeno, médio, grande ou personalizado) e copiar o `<iframe>` pronto. Muito usado em sites de *delivery* e páginas de contato/localização.

## Contexto isolado (`#document`)

- Cada `<iframe>` abre um **novo documento HTML** (`#document` próprio no inspetor do navegador), isolado da página principal — como uma "mini janela de navegador" embutida.
- O HTML, CSS e servidor dentro do `<iframe>` pertencem ao site incorporado.
