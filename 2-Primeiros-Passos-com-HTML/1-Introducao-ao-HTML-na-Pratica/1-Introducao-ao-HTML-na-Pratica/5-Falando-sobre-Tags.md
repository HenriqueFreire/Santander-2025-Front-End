# Falando sobre Tags

Resumo da aula prática sobre **tags HTML**, abertura/fechamento, combinação de tags e **tags sem fechamento (*self-closing*)**.

## Tags com abertura e fechamento

A maioria das tags delimita um trecho com `<tag>...</tag>`:

```html
<strong id="titulo">Meu primeiro <i>HTML</i>!</strong>
```
- `<i>...</i>`: formata em *itálico*.
- `<strong>...</strong>`: destaca em **negrito**.
- Tags podem ser **combinadas/aninhadas** (sempre fechando na ordem inversa da abertura).

## Tags sem fechamento (*void / self-closing*)

Algumas tags representam elementos únicos que não envolvem texto interno:
- `<input type="text">` — cria um campo de entrada.
- `<img src="imagem.png" alt="Descrição">` — exibe uma imagem.

> A aula também antecipa os **atributos** (ex.: `type="text"`), que serão detalhados na próxima aula.
