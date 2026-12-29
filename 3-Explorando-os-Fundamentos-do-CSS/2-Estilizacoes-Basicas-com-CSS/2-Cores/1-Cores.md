# Cores em CSS

O CSS oferece quatro formas principais de definir cores (como em `color`, `background-color`, `border-color`).

## Exemplo prático

Veja [`cores.html`](./cores.html).

| Formato | Exemplo | Características |
| --- | --- | --- |
| **Pré-definidas** | `deeppink`, `rebeccapurple`, `transparent`, `currentColor` | Cerca de 140+ palavras-chave em inglês. `currentColor` herda o valor atual de `color`. |
| **RGB / RGBA** | `rgb(255, 0, 128)` / `rgba(255, 0, 128, 0.5)` | Canais *Red*, *Green*, *Blue* (`0–255`) + canal **Alfa** (`0` transparente → `1` opaco). |
| **Hexadecimal** | `#ff0080` / `#f08` / `#ff008080` | Base 16 (`0–9`, `A–F`). Suporta forma abreviada (`#RGB`) e 8 dígitos com transparência (`#RRGGBBAA`). |
| **HSL / HSLA** | `hsl(330, 100%, 50%)` / `hsla(330, 100%, 50%, 0.5)` | *Hue* (ângulo `0–360°`), *Saturation* (`0–100%`), *Lightness* (`0–100%`) + canal **Alfa**. Muito intuitivo para criar variações de tom. |
