# Depurando o CSS

Depuração (**debug**) é o processo de inspecionar o código para identificar problemas e entender o comportamento real dos elementos no navegador. A principal ferramenta para isso é o **DevTools** do Google Chrome (presente de forma semelhante em outros navegadores).

## Como abrir o DevTools

- Botão direito → **Inspecionar**
- `F12`
- `Ctrl + Shift + I` ou `Ctrl + Shift + C` (já ativa o seletor de elementos)
- Pode ser ancorado embaixo, à esquerda, à direita ou em janela separada (*Dock side*).

## Recursos principais (aba `Elements`)

- **Árvore HTML:** visualizar e editar tags/textos temporariamente (dois cliques ou `F2`).
- **Painel `Styles`:** mostra todas as regras CSS aplicadas (as do autor e as padrões do navegador em itálico). Permite testar alterações em tempo real — ao recarregar (`F5`), volta ao arquivo original.
- **Box model visual:** exibe conteúdo, *padding*, borda e *margin* (destacando as áreas na tela ao passar o mouse).
- **Aba `Computed`:** lista os valores finais computados de cada propriedade (com filtro e opção *Show all*).
- **Toggle Device Toolbar (`Ctrl + Shift + M`):** simula telas responsivas e dispositivos (iPhone, iPad, Galaxy, rotação horizontal/vertical).
