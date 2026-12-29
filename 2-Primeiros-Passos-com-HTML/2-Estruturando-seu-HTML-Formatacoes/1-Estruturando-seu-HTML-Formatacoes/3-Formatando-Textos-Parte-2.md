# Formatando Textos — Parte 2

Nesta aula vimos a tag `<font>` para estilizar cor e família tipográfica diretamente no HTML — e por que hoje o recomendado é fazer isso com **CSS**.

## Exemplo prático

Veja o arquivo executável em [`3-formatando-textos-parte-2.html`](./3-formatando-textos-parte-2.html).

## A tag `<font>` (legada)

Sozinha, `<font>` não altera o texto; ela depende de atributos:

```html
<font color="red" face="'Trebuchet MS', Arial, Tahoma">Programe</font> o seu futuro global agora!
```

| Atributo | Função |
| --- | --- |
| `color` | Define a cor do texto (nome em inglês como `red`, ou formatos como hexadecimal, RGB/RGBA, HSL). |
| `face` | Define a família de fontes, com **lista de fallback** separada por vírgulas (se a primeira não existir no sistema do usuário, o navegador tenta a próxima). Nomes compostos usam aspas (ex.: `'Trebuchet MS'`). |

> **Nota:** a tag `<font>` está em desuso (obsoleta no HTML5). Em projetos reais, controle cores e fontes via **CSS**.

## Noções de tipografia

- **Serifadas (*serif*)**: possuem pequenos "pezinhos" nas extremidades das letras, guiando a leitura em textos longos (como livros).
- **Não serifadas (*sans-serif*)**: traços limpos sem serifas (ex.: Arial, Tahoma).
- **Monoespaçadas (*monospace*)**: todas as letras ocupam a mesma largura — muito usadas em código.

## Analogia do front-end

- **HTML**: o esqueleto (estrutura e conteúdo).
- **CSS**: a aparência (cores, fontes, layout).
- **JavaScript**: os músculos (interatividade e comportamento dinâmico).
